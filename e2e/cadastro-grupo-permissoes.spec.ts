import { expect, test } from '@playwright/test';
import {
  acceptConfirm,
  bootstrapCadastroPage,
  clickFirstEditAction,
  clickFirstTrashAction,
  fillInVisibleModal,
  openCrudModal,
  openTab,
  saveCrudModal,
} from './cadastros/support';

test.describe('Cadastro - Grupo Permissoes', () => {
  test('deve criar um grupo de permissoes', async ({ page }) => {
    await bootstrapCadastroPage(page);

    await openTab(page, 'Grupos de permissão');
    await openCrudModal(
      page,
      'cadastro-add-grupo-permissoes',
      'crud-form-grupo-permissoes'
    );

    await fillInVisibleModal(page, 'nome-field', 'Grupo Novo');

    await saveCrudModal(page, 'crud-save-grupo-permissoes');

    await expect(page.getByText('Grupo Novo').first()).toBeVisible();
  });

  test('deve editar um grupo de permissoes', async ({ page }) => {
    const state = await bootstrapCadastroPage(page);

    await openTab(page, 'Grupos de permissão');
    await clickFirstEditAction(page);
    await fillInVisibleModal(page, 'nome-field', 'Grupo Editado');
    await saveCrudModal(page, 'crud-save-grupo-permissoes');

    await expect
      .poll(() => state['grupo-permissoes'].some((item) => item.nome === 'Grupo Editado'))
      .toBeTruthy();
  });

  test('deve excluir (inativar) um grupo de permissoes', async ({ page }) => {
    const state = await bootstrapCadastroPage(page);

    await openTab(page, 'Grupos de permissão');
    await clickFirstTrashAction(page);
    await acceptConfirm(page);

    await expect
      .poll(() => state['grupo-permissoes'].some((item) => item.ativo === false))
      .toBeTruthy();
  });
});

test.describe('Cadastro - Grupo Permissoes: filtro por sistema', () => {
  test('chips ABA / Agenda / Financeiro filtram as duas colunas', async ({ page }) => {
    const state = await bootstrapCadastroPage(page);

    await openTab(page, 'Grupos de permissão');
    await openCrudModal(
      page,
      'cadastro-add-grupo-permissoes',
      'crud-form-grupo-permissoes'
    );
    await fillInVisibleModal(page, 'nome-field', 'Grupo Aplicador');

    const permissoes = page.getByRole('group', { name: 'Filtrar permissões por sistema' });
    const selecionados = page.getByRole('group', { name: 'Filtrar selecionados por sistema' });
    await expect(permissoes.getByRole('button', { name: 'Todas (6)' })).toBeVisible();
    await expect(permissoes.getByRole('button', { name: 'ABA (2)' })).toBeVisible();
    await expect(permissoes.getByRole('button', { name: 'Agenda (3)' })).toBeVisible();
    await expect(permissoes.getByRole('button', { name: 'Financeiro (1)' })).toBeVisible();

    await permissoes.getByRole('button', { name: 'ABA (2)' }).click();
    await expect(page.getByText('App: tela Resumos de sessão')).toBeVisible();
    await expect(page.getByText('Cadastro: usuários')).toHaveCount(0);

    // "mover todas" leva só as do filtro
    await page.locator('.p-picklist-transfer-buttons button').nth(1).click();
    await expect(selecionados.getByRole('button', { name: 'Todas (2)' })).toBeVisible();
    await expect(permissoes.getByRole('button', { name: 'Agenda (3)' })).toBeVisible();

    // filtro dos Selecionados esconde sem tirar
    await selecionados.getByRole('button', { name: 'Financeiro (0)' }).click();
    await expect(page.getByText('App: tela Resumos de sessão')).toHaveCount(0);

    await saveCrudModal(page, 'crud-save-grupo-permissoes');

    await expect
      .poll(() => {
        const grupo = state['grupo-permissoes'].find((item) => item.nome === 'Grupo Aplicador');
        return grupo?.permissoesId.map((p: any) => p?.id ?? p).sort();
      })
      .toEqual([4, 5]);
  });
});
