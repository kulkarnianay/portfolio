---
layout: post
title: About
permalink: /about/
comments: true
#gallery_images:
#  - missionary.jpg
#  - john_tamara.jpg
#  - tamara_fam.jpg
#  - surf.jpg
#  - john_lora.jpg
#  - lora_fam.jpg
#  - lora_fam2.jpg
#  - pj_party.jpg
#  - trent_family.png
#  - claire.jpg
#  - grandkids.jpg
#  - farm.jpg
---

<!-- markdownlint-disable MD033 -->

## As a conversation Starter 

Here are some places I went to.

<comment>
Flags are made using Wikipedia images
</comment>

<!-- The OCS grid grammar styles the container; JavaScript uses its id to add locations. -->
<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>

<script>
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container"); // This container connects to the HTML div

    // 2. Define a JavaScript object for our http source and our data rows for the Living in the World grid
  var http_source = "https://upload.wikimedia.org/wikipedia/";
  var living_in_the_world = [
    {"flag": "commons/0/01/Flag_of_California.svg", "greeting": "Hey", "description": "California - My home"},
    {"flag": "commons/a/a4/Flag_of_the_United_States.svg", "greeting": "Hello", "description": "United States"},
    {"flag": "en/4/41/Flag_of_India.svg", "greeting": "Namaste", "description": "India"},
    {"flag": "commons/5/5b/Flag_of_Hong_Kong.svg", "greeting": "Nei hou", "description": "Hong Kong"}
  ];


    // 3a. The OCS card grid adjusts its columns to the available space.

    // 3b. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        // Create a grid cell for each location
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";
        // Add "img" HTML tag for the flag
        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag; // concatenate the source and flag
        img.alt = location.flag + " Flag"; // add alt text for accessibility

        // Add "p" HTML tag for the description
        var description = document.createElement("p");
        description.textContent = location.description; // extract the description

        // Add "p" HTML tag for the greeting
        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;  // extract the greeting

        // Append img and p HTML tags to the grid item DIV
        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        // Append the grid item DIV to the container DIV
        container.appendChild(gridItem);
    }
</script>

### My Life
-I was born in August of 2012 as a first born

-In 2018, I got my baby brother who is now 8

-Around some time this year, I started to do competitive swimming

-I also took up an intrest in Arduino

### School

Here is what happened

- 🏫 I moved around a lot when I was a kid, so I had to move around elementary schools too.
- 🏫 Eventually, I landed in Dingeman Elementary for K - 4th, and Del Sur for 5th grade.
- 🎒 I stayed at Oak Valley Middle School for all 3 years
- 📚 Now, I'm here at Del Norte as a part of the class of 2030!


### Me

Here are some fun facts about me.

-Swimming 🏊‍♂️: Swimming is my ultimate reset button. Whenever I need to clear my head, floating or pushing through the water gives me an instant full-body workout that feels completely different from anything on land. There is something about being entirely submerged that tunes out the rest of the world and helps me completely decompress.

-Gaming 🎮: For me, gaming is all about total immersion, great storytelling, and active problem-solving. Whether I am navigating a massive open world or testing my reflexes in a fast-paced match, it is the best way to unwind, get completely lost in a virtual universe, and challenge myself at the same time.

-Reading Manga 📖: I love the unique artistic style, incredible pacing, and deep visual storytelling of manga. Because you read them from right to left, it instantly keeps you on your toes mentally, and the combination of striking art and emotional narratives just hits differently than reading traditional books. My favorite mangaka is Hirohiko Araki and my favorite series is Jojo's Bizzare Adventure.


### My intentions in this class

-💻 To be completley honest, I want to do this class because I like computers, and I want to learn how I can use them even better in this class. I also find that the skills we, as a group had been learning, have proven to be really useful, with a lot of things. In terms of this class, I want to learn how to make games such as a clicker game, a racing game, and a game with semi-decent physics.
