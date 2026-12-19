# Ex08 CAMU Schedule using Bootstrap
## Date:19/12/26

## AIM:
To design a responsive and visually appealing CAMU Schedule using Bootstrap.

## DESIGN STEPS:

### Step 1:
Clone the repository from GitHub.

### Step 2:
Create Django Admin project.

### Step 3:
Create a New App under the Django Admin project.

### Step 4:
Add the Bootstrap CDN link inside the ```<head>``` section.

### Step 5:
Insert a table element with Bootstrap table classes.

### Step 6:
Construct the complete table.

### Step 7:
Add a header/footer displaying copyright information.

### Step 8:
Publish the website in the LocalHost.

## PROGRAM :

    ```
    <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CAMU Schedule</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="style.css" rel="stylesheet">
</head>
<body>
  <nav class="navbar navbar-dark">
    <div class="container">
      <span class="navbar-brand fw-bold">CAMU <span class="fw-normal">| My Schedule</span></span>
      <span class="navbar-text text-white" id="today"></span>
    </div>
  </nav>

  <main class="container py-4">
    <section class="card mb-4" aria-label="Student details">
      <div class="card-body row g-2">
        <div class="col-sm-6 col-lg-3"><small class="text-muted d-block">Student</small><strong>Arun Kumar</strong></div>
        <div class="col-sm-6 col-lg-3"><small class="text-muted d-block">Register No.</small><strong>21CS1042</strong></div>
        <div class="col-sm-6 col-lg-3"><small class="text-muted d-block">Programme</small><strong>B.E. Computer Science</strong></div>
        <div class="col-sm-6 col-lg-3"><small class="text-muted d-block">Semester / Section</small><strong>V / A</strong></div>
      </div>
    </section>

    <h1 class="h4 mb-3">Daily Class Timetable</h1>
    <div class="btn-group flex-wrap mb-3" id="days" role="group" aria-label="Choose a day"></div>

    <div class="table-responsive">
      <table class="table table-bordered table-hover align-middle bg-white">
        <caption id="caption" class="caption-top fw-semibold"></caption>
        <thead class="table-dark">
          <tr><th>Period</th><th>Time</th><th>Course Code</th><th>Subject</th><th>Faculty</th><th>Room</th><th>Type</th></tr>
        </thead>
        <tbody id="rows"></tbody>
      </table>
    </div>
    <p class="text-muted small">Sample data for demonstration. Edit the timetable in script.js.</p>
  </main>

  <script src="script.js"></script>
</body>
</html>

    ```


## OUTPUT:

![alt text](<Screenshot 2026-12-19 155555.png>)
![alt text](<Screenshot 2026-12-19 155533.png>)

## RESULT:
A responsive and visually appealing CAMU Schedule web page using Bootstrap is designed successfully.
