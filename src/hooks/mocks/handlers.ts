import { rest } from "msw";

const url = process.env.REACT_APP_API_URL;

const handlers = [
  rest.post(`${url}/users/signup`, async (req, res, ctx) => {
    return res.once(ctx.status(201), ctx.json({}));
  }),

  rest.post(`${url}/users/signup`, async (req, res, ctx) => {
    return res.once(ctx.status(500), ctx.json({}));
  }),

  rest.delete(`${url}/letters/delete/:letterId`, async (req, res, ctx) => {
    return res.once(ctx.status(200), ctx.json({}));
  }),

  rest.post(`${url}/letters/create`, async (req, res, ctx) => {
    return res.once(ctx.status(200), ctx.json({}));
  }),

  rest.get(`${url}/letters/list`, (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: "",
          title: "",
          description: "",
          image: "",
          location: "",
        },
      ])
    );
  }),
];

export default handlers;
