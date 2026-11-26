import { expect, test, type Page } from '@playwright/test';

// Sair e entrar com outra pessoa na mesma aba: os pedidos têm de sair com o
// token de quem entrou por último. Antes, cada login somava um interceptador
// e o mais antigo vencia — a troca de senha obrigatória da Gabriela gravava a
// senha nova na conta de quem tinha entrado antes nela.
const usuarios: Record<string, { token: string; mustChangePassword: boolean }> = {
  'samara.adm': { token: 'token-samara', mustChangePassword: false },
  'gabriela.soria': { token: 'token-gabriela', mustChangePassword: true },
};

const entrar = async (page: Page, login: string) => {
  await page.getByTestId('username-field').locator('input').fill(login);
  await page.getByTestId('password-field').locator('input').fill('senha-qualquer');
  await page.getByRole('button', { name: 'Entrar' }).click();
};

test('troca de senha obrigatória vai com o token de quem entrou por último', async ({ page }) => {
  const trocasDeSenha: string[] = [];

  await page.route('**/api/**', async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname.replace('/api', '');
    const json = (body: unknown, status = 200) =>
      route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

    if (request.method() === 'GET' && path === '/') return json('backend-e2e-ok');

    if (request.method() === 'POST' && path === '/login') {
      const login = request.postDataJSON()?.username as string;
      const u = usuarios[login];
      return json({
        user: {
          id: login === 'samara.adm' ? 1 : 2,
          nome: login,
          login,
          perfil: { nome: 'Administrador' },
          permissoes: ['HOME'],
          mustChangePassword: u.mustChangePassword,
        },
        accessToken: u.token,
      });
    }

    if (request.method() === 'PUT' && path === '/usuarios/reset-senha') {
      trocasDeSenha.push(request.headers()['authorization'] ?? '');
      return json({});
    }

    return json({ data: [] });
  });

  await page.goto('/');

  // Samara entra, recarrega a página (a sessão volta do sessionStorage) e sai.
  await entrar(page, 'samara.adm');
  await expect(page.getByText('Bem vindo!')).toBeVisible();
  await page.reload();
  await expect(page.locator('.pi-sign-out')).toBeVisible();
  await page.locator('.pi-sign-out').click();
  await expect(page.getByTestId('username-field')).toBeVisible();

  // Gabriela entra na mesma aba e faz a troca obrigatória.
  await entrar(page, 'gabriela.soria');
  const troca = page.getByTestId('must-change-password-form');
  await expect(troca).toBeVisible();
  await troca.locator('input').nth(0).fill('NovaSenha123');
  await troca.locator('input').nth(1).fill('NovaSenha123');
  await troca.getByRole('button').last().click();

  await expect.poll(() => trocasDeSenha.length).toBe(1);
  expect(trocasDeSenha[0]).toBe('Bearer token-gabriela');
});
