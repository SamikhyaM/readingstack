
# <img src="images/favicon.png" width="50"> readingstack

## What is it?

Reading Stack is a personal book-organizing web application designed to make keeping track of what I read a little more enjoyable.

The idea started with a fairly simple problem: I kept coming across book recommendations and wanted somewhere to save them. My notes app wasn't quite what I wanted, and keeping track of books I owned, wanted to read, and had already finished was becoming a little messy.

So I decided to make my own!

Reading Stack brings these collections together through customizable bookshelves, a visual interface, and persistent user accounts. Built from scratch using HTML, CSS, JavaScript, and Supabase.
<div align="left">
  <img src="images/anteaterReading.png" width="300" align="left" style="margin-right: 20px;">

  ## What does it feature?

I didn't want the application to become too overwhelming, since it's ultimately meant to be an upgraded version of a list, after all. So I implemented:

- **Individual user accounts** – Others can create their own accounts and maintain their own personal collections.
- **Dynamic personal bookshelf** – The focal point of the website! The shelf expands to accommodate additional books, allowing users to organize as many as they'd like.
- **Custom book entries** – It's a personal bookshelf! Why not let users add their own book covers, titles, authors, reviews, and ratings?
- **Separate To-Read and Completed sections** – Keep track of books you want to read and those you've already finished without mixing everything together.
- **Edit and delete functionality** – Change book information or remove entries at any time. I often rethink my book ratings, too.
- **Dark and light modes** – A classic! Plus, I got to incorporate some sound effects.
</div>

## What about the design process?

I love this question!

I first established a visual direction after outlining the application's requirements (under "What does it feature?"). Using Canva's whiteboard feature, I created a miniature mood board to explore the overall aesthetic.

I had so much fun with it that I ended up repeating the process for every page, even creating separate concepts for individual graphics (which, yes, I drew myself!).

I wanted to preserve the website's emphasis on usability while still giving it some personality. I spent quite a bit of time brainstorming layouts, colors, and aesthetics to find that balance. I wanted some vibrancy so it wouldn't feel too corporate, so I might have leaned a little too close to "fun and unique"... whoops!

<p align="center">
  <img src="images/moodboard1.png" width="400">
  <img src="images/moodboard2.png" width="400">
</p>

## That's great and all, but tell me about the technical stuff!

Alright!

The application was built using HTML, CSS, and JavaScript. I deliberately chose a straightforward stack because I wanted to implement the functionality myself rather than rely on AI-generated code. It was also a great opportunity to practice JavaScript interactions and event handling!

One of the more interesting challenges was developing the dynamic bookshelf. I wanted it to accommodate an unlimited number of books while maintaining a consistent layout of three books per row.

The original prototype only supported completed books, but I eventually decided to separate the collection into To-Read and Completed sections. This meant reworking the original data structure and connecting the book collections to their corresponding shelf segments. I used 2D arrays to organize the books and manage their placement within the interface. There were a few iterations (and mistakes) along the way, but I got it working!

I also want to take a moment to mention **Supabase**, which I used for authentication and persistent user data.

It was surprisingly straightforward to integrate into the project. Supabase allows you to create database tables through its dashboard or manually using SQL, and I ended up using a combination of both.

I originally considered implementing email verification, but decided it was unnecessary for a relatively low-stakes personal project. Instead, I created a username-based sign-in experience using Supabase authentication. All in all, implementing user accounts was much less intimidating than I initially expected!
  
## What did I learn?

<div align="left">
  <img src="images/anteaterSleeping.png" width="300" align="right" style="margin-left: 20px;">
First of all, that I'm still pretty good at JavaScript (hehe). But also:

- **Databases aren't as intimidating as they seem.** Implementing persistent storage and authentication in a personal project was a great learning experience. I'll definitely be incorporating these features into future projects!
- **Manage your project scope.** This applies to pretty much any project, but I learned firsthand that every additional feature increases the workload. It's better to have a completed, functional application than a dozen half-finished ideas.
- **Build on what you already have.** Even if you only have part of a feature implemented (like initially getting completed books onto the shelf), that foundation makes it easier to develop the rest. Keep going!
- **Find your creative direction.** This one's a little silly, but if you're feeling uninspired while designing, try coming up with a color scheme or mascot! Sometimes you need a box before you can think outside of it.
</div>

## Finally, why anteaters?

I've been seeing some really cute pictures of anteaters for a while now, and I really wanted to incorporate one into a project.

Originally, I was just going to crochet one. But now I've found it a little home as a mascot, too! Plus: I'd bet an anteater doesn't sound like the most well-read animal to you... does it?

(If not an anteater, I probably would've used a penguin! I just wanted to use something a bit more unique than an owl or cat.)
