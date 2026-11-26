import { expect, test, type Page } from '@playwright/test';

// Bloco da Visão da clínica que a API recusa por permissão (403) só não
// aparece — sem toast. Outros erros continuam avisando. (A tela mostra um
// toast por vez, por isso cada caso roda sozinho.)
const abrirVisaoDaClinica = async (page: Page, status: number, corpo: object) => {
  await page.route('**/api/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const method = request.method();
    const path = url.pathname.replace('/api', '');

    const json = (body: unknown, code = 200) =>
      route.fulfill({ status: code, contentType: 'application/json', body: JSON.stringify(body) });

    if (method === 'GET' && path === '/') return json('backend-e2e-ok');

    if (method === 'POST' && path === '/login') {
      return json({
        user: {
          id: 999,
          nome: 'Usuario E2E',
          login: 'usuario.teste',
          perfil: { nome: 'Coordenadora', codigo: 'coordenadora' },
          permissoes: ['HOME', 'DASHBOARD', 'DASHBOARD_RESUMO'],
        },
        accessToken: 'e2e-token',
      });
    }

    if (path.startsWith('/dashboard/resumo')) return json(corpo, status);

    return json({ data: [] });
  });

  const resposta = page.waitForResponse((r) => r.url().includes('/dashboard/resumo'));
  await page.goto('/');
  await page.getByTestId('username-field').locator('input').fill('usuario.teste');
  await page.getByTestId('password-field').locator('input').fill('12345678');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByText('Visão da clínica')).toBeVisible();
  await resposta;
};

test('Visão da clínica: bloco recusado por permissão (403) não mostra toast', async ({ page }) => {
  await abrirVisaoDaClinica(page, 403, {
    message: 'Acesso negado: perfil sem permissão.',
    codigo: 'SEM_PERMISSAO',
  });
  // Dá tempo do toast aparecer, se fosse aparecer.
  await page.waitForTimeout(1000);
  await expect(page.getByText('Acesso negado: perfil sem permissão.')).toHaveCount(0);
});

test('Visão da clínica: erro de servidor (500) num bloco continua avisando', async ({ page }) => {
  await abrirVisaoDaClinica(page, 500, {
    message: 'Falha inesperada no servidor.',
    codigo: 'ERRO_INTERNO',
  });
  await expect(page.getByText('Falha inesperada no servidor.')).toBeVisible();
});
