import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

const schema = a.schema({
  Expense: a
    .model({
      name: a.string(),     // add .required() if you want to enforce it
      amount: a.float(),    // add .required() if you want to enforce it
    })
    .authorization((allow) => [allow.owner()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "userPool",
  },
});
