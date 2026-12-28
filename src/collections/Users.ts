import type { CollectionConfig } from "payload";

/** Admin accounts. First user is created via /admin on a fresh database. */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Пользователь", plural: "Пользователи" },
  auth: {
    // Payload's default cookie is not marked Secure; on the live https site it must be.
    cookies: { secure: process.env.NODE_ENV === "production", sameSite: "Lax" },
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "role"],
    group: "Настройки",
  },
  access: {
    // Only admins may create/delete accounts or see/edit other people's accounts.
    // Editors can read and edit only themselves (Payload's default let any logged-in
    // user edit ANY account, the admin's email and password included).
    create: ({ req }) => req.user?.role === "admin",
    delete: ({ req }) => req.user?.role === "admin",
    read: ({ req }) => (req.user?.role === "admin" ? true : req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => (req.user?.role === "admin" ? true : req.user ? { id: { equals: req.user.id } } : false),
    unlock: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "name", type: "text", label: "Имя" },
    {
      name: "role",
      type: "select",
      label: "Роль",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Администратор", value: "admin" },
        { label: "Редактор", value: "editor" },
      ],
      admin: { description: "Администратор управляет пользователями и настройками." },
      // An editor must not be able to promote themselves to admin.
      access: {
        create: ({ req }) => req.user?.role === "admin",
        update: ({ req }) => req.user?.role === "admin",
      },
    },
  ],
};
