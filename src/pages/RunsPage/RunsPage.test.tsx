
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import {
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';

import * as runsService from '../../services/runsService';
import { RunsPage } from './RunsPage';
import { mockRuns } from '../../data/mockRuns';

const LocationDisplay = () => {
  const location = useLocation();

  return (
    <output aria-label="Current URL">
      {location.search}
    </output>
  );
};


const renderRunsPage = (initialEntry = '/runs') => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <>
        <RunsPage />
        <LocationDisplay />
      </>
    </MemoryRouter>,
  );
};


describe('RunsPage', () => {
  beforeEach(() => {
    vi.spyOn(runsService, 'getRuns').mockResolvedValue(mockRuns);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('filters runs by status', async () => {
    const user = userEvent.setup();

    renderRunsPage();

    // Дожидаемся загрузки списка
    await screen.findByRole('searchbox', {
      name: 'Search runs',
    });

    const statusSelect = screen.getByLabelText('Status');

    await user.selectOptions(statusSelect, 'succeeded');

    expect(
      screen.getByRole('button', { name: /Fix checkout tests/ })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /Add user notifications/ })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('button', { name: /Auth refactor/ })
    ).not.toBeInTheDocument();
  });

  it('searches runs by repository name', async () => {
    const user = userEvent.setup();

    renderRunsPage();

    const searchInput = await screen.findByRole('searchbox', {
      name: 'Search runs',
    });

    await user.type(searchInput, 'payments');

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Fix checkout tests/ })
      ).toBeInTheDocument();

     expect(
      screen.queryByRole('button', { name: /Auth refactor/ })
      ).not.toBeInTheDocument();

      expect(
      screen.getByRole('button', { name: /Refactor payment service/ })
    ).toBeInTheDocument();
    }, { timeout: 1000 });




  });


it('combines search and status filters', async () => {
  const user = userEvent.setup();

  renderRunsPage();

  const searchInput = await screen.findByRole('searchbox', {
    name: 'Search runs',
  });

  await user.type(searchInput, 'payments');

  // Ждём завершения debounce поиска.
  await waitFor(() => {
    expect(
      screen.getByRole('button', { name: /Fix checkout tests/ })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /Refactor payment service/ })
    ).toBeInTheDocument();
  }, { timeout: 3000 });

  const statusSelect = screen.getByLabelText('Status');

  await user.selectOptions(statusSelect, 'succeeded');

  expect(
    screen.getByRole('button', { name: /Fix checkout tests/ })
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('button', { name: /Refactor payment service/ })
  ).not.toBeInTheDocument();

  expect(
    screen.queryByRole('button', { name: /Auth refactor/ })
  ).not.toBeInTheDocument();
});


  it('opens run details when a run is clicked', async () => {
    const user = userEvent.setup();

    renderRunsPage();

    const runCard = await screen.findByRole('button', {
      name: /Fix checkout tests/,
    });

    await user.click(runCard);

    const dialog = screen.getByRole('dialog');

    expect(dialog).toBeInTheDocument();

    expect(
      within(dialog).getByText('Fix checkout tests')
    ).toBeInTheDocument();

    expect(
      within(dialog).getByText(
        'Successfully fixed checkout tests. All 24 tests passed.'
      )
    ).toBeInTheDocument();
  });



it('sorts runs by creation date', async () => {
  const user = userEvent.setup();

  renderRunsPage();

  await screen.findByRole('searchbox', {
    name: 'Search runs',
  });

  const sortSelect = screen.getByLabelText('Sort by date');

  const getRunCards = () =>
    screen.getAllByRole('button', {
      name: /Update dependencies|Auth refactor|Fix checkout tests|Optimize database queries|Add user notifications|Refactor payment service/,
    });

  // По умолчанию: от новых к старым.
  expect(getRunCards()[0]).toHaveAccessibleName(
    /Update dependencies/,
  );

  // Переключаем сортировку: от старых к новым.
  await user.selectOptions(sortSelect, 'oldest');

  await waitFor(() => {
    expect(getRunCards()[0]).toHaveAccessibleName(
      /Refactor payment service/,
    );
  });
  });

  it('updates URL when status filter changes', async () => {
  const user = userEvent.setup();

  renderRunsPage();

  await screen.findByRole('searchbox', {
    name: 'Search runs',
  });

  const statusSelect = screen.getByLabelText('Status');

  await user.selectOptions(statusSelect, 'succeeded');

  await waitFor(() => {
    expect(
      screen.getByLabelText('Current URL')
    ).toHaveTextContent('status=succeeded');
  });
});


it('restores filters and sorting from URL', async () => {
  renderRunsPage('/runs?status=queued&sort=oldest');

  await screen.findByRole('searchbox', {
    name: 'Search runs',
  });

  // Проверяем, что значения фильтра и сортировки восстановлены.
  expect(screen.getByLabelText('Status')).toHaveValue('queued');
  expect(screen.getByLabelText('Sort by date')).toHaveValue('oldest');

  const runCards = screen.getAllByRole('button', {
    name: /Update dependencies|Refactor payment service/,
  });

  // Среди queued-запусков сначала должен идти самый старый.
  expect(runCards).toHaveLength(2);

  expect(runCards[0]).toHaveAccessibleName(
    /Refactor payment service/,
  );

  expect(runCards[1]).toHaveAccessibleName(
    /Update dependencies/,
  );

  // Запуски с другими статусами не должны отображаться.
  expect(
    screen.queryByRole('button', { name: /Auth refactor/ }),
  ).not.toBeInTheDocument();
});


});
