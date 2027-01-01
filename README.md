# Road To Code, version 1

The first version of a student site for a coding community, built on the Notus React template.

## Features

- Student registration and login
- Landing, profile and dashboard pages
- Charts and responsive layout

## Built with

React, Tailwind CSS, Node.js, Express, MongoDB

## Run locally

Create `backend/.env`:

```
ATLAS_URI=mongodb://127.0.0.1:27017/roadtocode
```

Then run:

```sh
npm install
npm install --prefix backend
npm install -g nodemon
npm start
```

The API runs on port 4000.

## Notes

- The client uses an older Create React App. On Node 17 or later, set `NODE_OPTIONS=--openssl-legacy-provider` if the build reports an OpenSSL error.
- UI based on [Notus React](https://github.com/creativetimofficial/notus-react) by Creative Tim.
- The newer version is [roadtocode4u-v2](https://github.com/mrriteshjangir/roadtocode4u-v2).
