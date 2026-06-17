const tasks = [
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    title: 'Připravit prezentaci k semináři',
    description: 'Dokončit PowerPoint s výsledky týmového projektu a připravit 10minutový projev.',
    status: 'in_progress',
    createdAt: '2026-06-01T09:00:00.000Z',
    updatedAt: '2026-06-10T14:30:00.000Z',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
    title: 'Odevzdat semestrální práci',
    description: 'Napsat závěrečnou kapitolu a odevzdat PDF do Moodle do pátku 23:59.',
    status: 'todo',
    createdAt: '2026-05-20T08:00:00.000Z',
    updatedAt: '2026-05-20T08:00:00.000Z',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    title: 'Projít materiály k zkoušce',
    description: 'Projít přednáškové slidy a cvičení z kapitol 1–5 učebnice.',
    status: 'todo',
    createdAt: '2026-06-05T10:00:00.000Z',
    updatedAt: '2026-06-05T10:00:00.000Z',
  },
  {
    id: 'd4e5f6a7-b8c9-0123-def0-234567890123',
    title: 'Domluvit konzultaci s vyučujícím',
    description: 'Poslat e-mail doc. Novákovi a domluvit termín konzultace k BP.',
    status: 'done',
    createdAt: '2026-05-15T11:00:00.000Z',
    updatedAt: '2026-05-18T16:00:00.000Z',
  },
  {
    id: 'e5f6a7b8-c9d0-1234-ef01-345678901234',
    title: 'Aktualizovat poznámky z přednášky',
    description: 'Dopsat chybějící části z přednášky o REST API a OpenAPI specifikaci.',
    status: 'in_progress',
    createdAt: '2026-06-08T13:00:00.000Z',
    updatedAt: '2026-06-12T09:15:00.000Z',
  },
];

function getAll(status) {
  if (status) {
    return tasks.filter((task) => task.status === status);
  }
  return tasks;
}

function getById(id) {
  return tasks.find((task) => task.id === id);
}

function create(data) {
  tasks.push(data);
  return data;
}

function update(id, data) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return undefined;
  }
  tasks[index] = { ...tasks[index], ...data };
  return tasks[index];
}

function remove(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return false;
  }
  tasks.splice(index, 1);
  return true;
}

module.exports = {
  tasks,
  getAll,
  getById,
  create,
  update,
  remove,
};
