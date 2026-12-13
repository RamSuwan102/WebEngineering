export class UsersController {
  constructor(usersService) {
    this.usersService = usersService;
  }

  list = async (req, res) => {
    const result = await this.usersService.list(req.query);
    const { page, limit, total, totalPages } = result.meta;
    const base = `${req.baseUrl}?limit=${limit}`;

    res.json({
      ...result,
      links: {
        self: `${base}&page=${page}`,
        first: `${base}&page=1`,
        last: `${base}&page=${totalPages}`,
        ...(page > 1 ? { prev: `${base}&page=${page - 1}` } : {}),
        ...(page < totalPages ? { next: `${base}&page=${page + 1}` } : {}),
      },
    });
  };

  getById = async (req, res) => {
    res.json({ data: await this.usersService.getById(req.params.id) });
  };

  create = async (req, res) => {
    const user = await this.usersService.create(req.body);
    res.status(201).location(`${req.baseUrl}/${user.id}`).json({ data: user });
  };

  update = async (req, res) => {
    res.json({
      data: await this.usersService.update(req.params.id, req.body),
    });
  };

  remove = async (req, res) => {
    await this.usersService.remove(req.params.id);
    res.status(204).end();
  };
}
