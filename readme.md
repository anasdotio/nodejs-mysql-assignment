# Node.js MySQL Assignment

## Overview

This project is a Node.js and MySQL based API that accepts a user's location and image, validates whether the user is within a 50 KM radius of a predefined static location, compresses the uploaded image, and stores it directly in a MySQL database.

The project was developed as part of the Node.js Assignment.

---

## Features

- Upload image using multipart/form-data
- Validate latitude and longitude inputs
- Calculate geographical distance using the Haversine Formula
- Verify user is within 50 KM of the predefined location
- Compress uploaded image using Sharp
- Store compressed image directly in MySQL (LONGBLOB)
- Centralized error handling
- Input validation using express-validator

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- Multer
- Sharp
- express-validator
- dotenv

---

## Project Structure

```text
src/
│
├── app.js
│
├── config/
│   └── db.js
│
├── constants/
│   ├── location.js
│   └── createUploadsTable.js
│
├── controllers/
│   └── upload.controller.js
│
├── middlewares/
│   ├── globalError-handler.js
│   └── validation.middleware.js
│
├── routes/
│   └── upload.routes.js
│
├── services/
│   ├── image.service.js
│   ├── location.service.js
│   └── upload.service.js
│
├── utils/
│   ├── api-error.js
│   ├── api-response.js
│   ├── async-handler.js
│   └── distance.js
│
└── validators/
    └── upload.validator.js
```

---

## Installation

### Clone Project

```bash
git clone https://github.com/anasdotio/nodejs-mysql-assignment.git
cd nodejs-mysql-assignment
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=node_assignment
```

### Start Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

---

## Running MySQL Using Docker

```bash
docker run -d \
--name mysql-assignment \
-e MYSQL_ROOT_PASSWORD=root123 \
-e MYSQL_DATABASE=node_assignment \
-p 3306:3306 \
mysql:8.0
```

---

## API Endpoint

### Upload Image

```http
POST /api/upload
```

Content-Type:

```text
multipart/form-data
```

Request Fields:

| Field     | Type   | Required |
| --------- | ------ | -------- |
| latitude  | number | Yes      |
| longitude | number | Yes      |
| image     | file   | Yes      |

Example:

```text
latitude: 28.5355
longitude: 77.3910
image: image.jpg
```

---

## Success Response

```json
{
  "statusCode": 201,
  "message": "Image uploaded successfully",
  "data": {
    "uploadId": 1,
    "distance": 19.8
  }
}
```

---

## Out Of Range Response

```json
{
  "success": false,
  "message": "Not in range"
}
```

---

## Location Validation Logic

A predefined static location is configured inside:

```text
src/constants/location.js
```

Current configuration:

```js
STATIC_LAT: 28.6139;
STATIC_LON: 77.209;
MAX_DISTANCE_KM: 50;
```

The API compares:

```text
Static Location
        VS
User Location
```

If the calculated distance exceeds 50 KM:

```text
Upload Rejected
```

Otherwise:

```text
Image Compressed
        ↓
Saved To MySQL
```

---

## How location.service.js Works

File:

```text
src/services/location.service.js
```

Responsibilities:

- Receives user latitude and longitude
- Calculates distance from static location
- Uses Haversine Formula
- Returns:
  - distance
  - withinRange status

Example:

```js
{
  distance: 19.43,
  withinRange: true
}
```

---

## How distance.js Works

File:

```text
src/utils/distance.js
```

Purpose:

Implements the Haversine Formula to calculate the distance between two geographic coordinates.

This ensures accurate distance calculation on the Earth's surface.

---

## How image.service.js Works

File:

```text
src/services/image.service.js
```

Responsibilities:

- Receives uploaded image buffer
- Compresses image using Sharp
- Resizes image width to 800px
- Converts image to optimized JPEG format
- Returns compressed image buffer

Why?

- Reduces storage usage
- Improves database efficiency
- Meets assignment requirement to optimize image size before storage

---

## How upload.service.js Works

File:

```text
src/services/upload.service.js
```

Responsibilities:

- Inserts upload data into MySQL
- Stores:
  - latitude
  - longitude
  - compressed image buffer

Returns:

```js
uploadId;
```

after successful insertion.

---

## Controller Workflow

File:

```text
src/controllers/upload.controller.js
```

Workflow:

1. Receive image and coordinates
2. Validate request
3. Verify location range
4. Compress image
5. Save image into MySQL
6. Return success response

---

## Database Schema

Table:

```sql
CREATE TABLE uploads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  latitude DOUBLE NOT NULL,
  longitude DOUBLE NOT NULL,
  image LONGBLOB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Screenshots

### Postman Request

![project Screenshot](./screenshots/Screenshot-postman-request.png)

### Successful Upload Response

![project Screenshot](./screenshots/Screenshot-successfull-upload.png)

### Out Of Range Response

![project Screenshot](./screenshots/Screenshot-outof-range.png)

### MySQL Database Records

![project Screenshot](./screenshots/Screenshot-mysql-db-record.png)

---
