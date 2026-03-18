# MajorP

MajorP is a Node.js and Express travel listing app with user authentication, image uploads, reviews, and map-based location preview. Users can browse listings, create and manage their own stays, upload listing images to Cloudinary, and geocode locations through Google Maps services.

## Stack

- Node.js
- Express
- MongoDB with Mongoose
- EJS and `ejs-mate`
- Passport local authentication
- Cloudinary for image storage
- Google Geocoding and Maps

## Features

- User signup, login, and logout
- Create, edit, view, search, and delete listings
- Upload listing images with Multer and Cloudinary
- Review system with ownership checks
- Geocoded listing locations
- Google Maps preview for listing creation and detail pages
- Flash messaging and session-based auth

## Project Structure

```text
.
|-- app.js
|-- cloudConfig.js
|-- middleware.js
|-- schema.js
|-- controllers/
|-- models/
|-- public/
|-- routes/
|-- utils/
`-- views/
```

## Requirements

- Node.js `20.19.3`
- MongoDB Atlas connection string or another MongoDB deployment
- Cloudinary account
- Google Maps API credentials with Geocoding enabled

## Environment Variables

Create a `.env` file in the project root.

### Required

- `ATLAS_URL`
  MongoDB connection string used by Mongoose and the session store.

- `SECRET`
  Session and store encryption secret.

- `CLOUD_NAME`
  Cloudinary cloud name.

- `CLOUD_API_KEY`
  Cloudinary API key.

- `CLOUD_API_SECRET`
  Cloudinary API secret.

- `GEOCODING_API_KEY`
  Google Geocoding API key used on the server.

- `MAP_TOKEN`
  Google Maps JavaScript API key used in the client.

### Optional

- `PORT`
  Server port. Defaults to `8080`.

- `NODE_ENV`
  Set to `production` in deployed environments.

- `MAP_ID`
  Google Maps map ID. If not set, the app falls back to `DEMO_MAP_ID`.

- `CLOUDINARY_FOLDER`
  Cloudinary folder name for uploaded images. Defaults to `wanderlust`.

## Installation

```bash
npm install
```

## Running Locally

Start the server:

```bash
npm start
```

The app will run at:

```text
http://localhost:8080
```

If `PORT` is set, that value is used instead.

## Available Scripts

```bash
npm start
```

Starts the application.

```bash
npm run check
```

Runs a syntax check on the main server entry file.

```bash
npm test
```

Currently mapped to the same syntax check command.

## Deployment Notes

- Set `NODE_ENV=production`.
- Set a strong `SECRET`.
- Provide a real `MAP_ID` if you want a production Google Maps style instead of the demo fallback.
- Make sure your MongoDB connection string allows connections from your deployment platform.
- Make sure your Cloudinary and Google API credentials are valid in the deployment environment.
- The app uses secure cookies only when `NODE_ENV` is `production`, so deploy behind HTTPS.

## Important Behavior

- Listing creation requires an uploaded image.
- Listing updates allow keeping the existing image if no new file is uploaded.
- Location preview and saved listing geometry depend on successful Google Geocoding responses.
- Review deletion and listing editing are protected by ownership checks.

## Known Gaps

- There is no automated integration or unit test suite yet.
- `npm test` does not run behavioral tests; it only checks syntax.

## License

ISC
