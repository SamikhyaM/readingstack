const supabaseUrl = "https://ywfxitooguxmzyagizsa.supabase.co";
const supabaseKey = "sb_publishable_0-eG5U5BYXdMIHDrVp0E7w_i39Nmna3";

const supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);
console.log(supabaseClient);

const books = [];
const shelves = [[]];
const shelfCapacity = 3;
const toReadShelves = [[]];

let editingBook = false;
let selectedShelfType = null;
let selectedBook = null;
let selectedShelfIndex = null;
let selectedBookCover = null;
const notesInput = document.getElementById("notes");



function createShelf() {
    const shelf = document.createElement("div");
    shelf.classList.add("shelfSection");

    document.getElementById("readGroup").appendChild(shelf);

    return shelf;
}
function createToReadShelf() {
    const shelf = document.createElement("div");
    shelf.classList.add("shelfSection");

    document.getElementById("toReadGroup").appendChild(shelf);

    return shelf;
}

async function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const imageSrc = document.getElementById("imageSrc").value;
    const rating = document.getElementById("rating").value;
    const notes = document.getElementById("notes").value;



    const { data: { user }, error } = await supabaseClient.auth.getUser();

    if (error || !user) {
        console.log("No logged-in user:", error);
        return;
    }
let data, insertError;

if (editingBook) {
    const result = await supabaseClient
        .from("books")
        .update({
            title: title,
            author: author,
            image_url: imageSrc,
            rating: Number(rating),
            notes: notes
        })
        .eq("id", selectedBook.id)
        .select()
        .single();

    data = result.data;
    insertError = result.error;

} else {
    const result = await supabaseClient
        .from("books")
        .insert({
            user_id: user.id,
            title: title,
            author: author,
            image_url: imageSrc,
            rating: Number(rating),
            notes: notes,
            status: "read"
        })
        .select()
        .single();

    data = result.data;
    insertError = result.error;
}

if (insertError) {
    console.log("Error saving book:", insertError);
    return;
}

console.log("Book saved:", data);
    if (editingBook) {
    Object.assign(selectedBook, data);
    selectedBookCover.src = data.image_url;
    } else {
        displayBook(data);
    }
    
    if (editingBook) {
    document.getElementById("descTitle").textContent = data.title;
    document.getElementById("descAuthor").textContent = data.author;
    document.getElementById("ratingValue").textContent = data.rating + " / 5";
    document.getElementById("descNotes").textContent = data.notes;
    document.getElementById("descImage").src = data.image_url;
    }
    editingBook = false;
    document.getElementById("bookForm").reset();
    document.querySelector(".formBox").style.display = "none";

}
function displayBook(book) {
    let shelfIndex = findAvailableShelf();
    let currentShelf;

    if (shelfIndex === -1) {
        currentShelf = createShelf();
        shelves.push([]);
        shelfIndex = shelves.length - 1;
    } else {
        currentShelf = document.querySelectorAll(
            "#mainShelf .shelfSection"

        )[shelfIndex];
    }

    shelves[shelfIndex].push(book);

    const bookCover = new Image(100, 200);
    bookCover.src = book.image_url;
    bookCover.classList.add("bookCover");

    currentShelf.appendChild(bookCover);

    bookCover.addEventListener("click", function() {
        selectedShelfType = "read";
        selectedBook = book;
        selectedShelfIndex = shelfIndex;
        selectedBookCover = bookCover;

        document.getElementById("descTitle").textContent = book.title;
        document.getElementById("descAuthor").textContent = book.author;
        document.getElementById("ratingValue").textContent = book.rating + " / 5";
        document.getElementById("descNotes").textContent = book.notes;
        document.getElementById("descImage").src = book.image_url;
        const bookPosition = bookCover.getBoundingClientRect();

const desc = document.getElementById("bookDesc");
        
document.getElementById("bookDesc").style.display = "block";
        
    });
}
function displayToReadBook(book) {
    let shelfIndex = findAvailableToReadShelf();
    let currentShelf;

    if (shelfIndex === -1) {
        currentShelf = createToReadShelf();
        toReadShelves.push([]);
        shelfIndex = toReadShelves.length - 1;
    } else {
        currentShelf = document.querySelectorAll(
            "#toReadGroup .shelfSection"
        )[shelfIndex];
    }

    toReadShelves[shelfIndex].push(book);

    const bookCover = new Image(100, 200);
    bookCover.src = book.image_url;
    bookCover.classList.add("bookCover");

    currentShelf.appendChild(bookCover);

    bookCover.addEventListener("click", function() {
        selectedShelfType = "to_read";
        selectedBook = book;
        selectedShelfIndex = shelfIndex;
        selectedBookCover = bookCover;

        document.getElementById("descTitle").textContent = book.title;
        document.getElementById("descAuthor").textContent = book.author;
        document.getElementById("descImage").src = book.image_url;

        document.getElementById("descRating").style.display = "none";
        document.querySelector(".reviewLabel").style.display = "none";
        document.getElementById("descNotes").style.display = "none";
        const bookPosition = bookCover.getBoundingClientRect();

        const desc = document.getElementById("bookDesc");
        
        document.getElementById("bookDesc").style.display = "block";
    });
}
function showToForm() {
    document.querySelector(".formToReadBox").style.display = "block";
}


async function deleteEntry() {
    if (!selectedBook) return;

    const soundEffect = document.getElementById("delete");
    const newSound = new Audio(soundEffect.currentSrc);
    newSound.play();

    const { error } = await supabaseClient
        .from("books")
        .delete()
        .eq("id", selectedBook.id);

    if (error) {
        console.log("Error deleting book:", error);
        return;
    }
    closeBookDesc();
    let currentShelves;

    if (selectedShelfType === "read") {
        currentShelves = shelves;
    } else {
        currentShelves = toReadShelves;
    }

    const bookIndex = currentShelves[selectedShelfIndex]
        .indexOf(selectedBook);

    if (bookIndex !== -1) {
        currentShelves[selectedShelfIndex].splice(bookIndex, 1);
    }

    selectedBookCover.remove();
    if (currentShelves[selectedShelfIndex].length === 0) {
    const shelfElement = selectedBookCover.parentElement;
    shelfElement.remove();

    currentShelves.splice(selectedShelfIndex, 1);
    }
    

    selectedBook = null;
    selectedShelfIndex = null;
    selectedBookCover = null;
    selectedShelfType = null;
    
}

function findAvailableShelf() {
    return shelves.findIndex((shelf, index) => {
        let capacity = index === 0 ? 2 : shelfCapacity;
        return shelf.length < capacity;
    });
}
function findAvailableToReadShelf() {
    return toReadShelves.findIndex((shelf, index) => {
        let capacity = index === 0 ? 2 : shelfCapacity;
        return shelf.length < capacity;
    });
}


function showForm(){
    editingBook = false;
    const form = document.getElementsByClassName("formBox")[0];
    form.style.display = "block";

}

function closeForm(){
    document.getElementById("bookForm").reset();
    const form = document.getElementsByClassName("formBox")[0];
    form.style.display = "none";
}
function closeBookDesc(){
    const desc = document.getElementById("bookDesc");
    desc.style.display = "none";
}


function changeMode(){
    const soundEffect = document.getElementById("click");
    const newSound = new Audio(soundEffect.currentSrc);
    newSound.play();
    const toggleBtn = document.getElementsByClassName("modeToggle")[0];
    let current = document.body.style.backgroundColor;
    if(current != "black"){
        document.body.style.backgroundColor = "black";
        document.body.classList.add("bodyBackground");
        toggleBtn.style.color = "white";
        toggleBtn.textContent = "ᶻ𝗓𐰁(ᴗ ˳ ᴗ)";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.classList.remove("bodyBackground");
        toggleBtn.style.color = "black";
        toggleBtn.textContent = "(• ᴗ •)";
    }
}
async function getBooks() {
    const { data, error } = await supabaseClient
        .from("books")
        .select("*")
        .order("created_at", { ascending: true });

    if (error) {
        console.log(error);
        return;
    }

    console.log("Books retrieved:", data);

    return data;
}
async function loadBooks() {
    const savedBooks = await getBooks();

    if (!savedBooks) return;

savedBooks.forEach(book => {
    if (book.status === "read") {
        displayBook(book);
    } else {
        displayToReadBook(book);
    }
});
}



function usernameToEmail(username) {
    return `${username.trim().toLowerCase()}@users.readingstack.invalid`;
}
const signUpForm = document.getElementById("signUpForm");
if (signUpForm) {
    signUpForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const username = document.getElementById("signUpUsername").value;
        const email = usernameToEmail(username);
        const password = document.getElementById("signUpPassword").value;

        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password
        });

        if (error) {
            alert("Couldn't create your account (◞‸◟,). Your username may already be taken, or your password may be too short (at least 6 characters).");
            return;
        }

        document.getElementById("authMessage").textContent =
            "Account created successfully!";

        signUpForm.reset();
    });
}
const loginForm = document.getElementById("loginForm");
if (loginForm) {

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    console.log("Signup form submitted");

    const username = document.getElementById("loginUsername").value;
    const email = usernameToEmail(username);
    const password = document.getElementById("loginPassword").value;
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert("Incorrect username or password. Please try again! (ᵕ—_—)");
            return;
        }   

        document.getElementById("loginMessage").textContent = "Successfully logged in!";
        console.log("Login successful!");
        
        window.location.href = "index.html";
    });
}
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", async function() {
        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            alert("An error has prevented you from logging out.");
            return;
        }

        alert("You have logged out!");
        window.location.href = "title.html";
    });
}
async function checkSession() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.log(error);
        return;
    }

    if (data.session) {
        console.log("User is logged in:", data.session.user);
        await loadBooks();
        getBooks();
    } else {
        console.log("No user is logged in.");
    }
}

checkSession();
supabaseClient.auth.onAuthStateChange((event, session) => {
    console.log("Auth event:", event);

    if (session) {
        console.log("Current user:", session.user);
    } else {
        console.log("No active user.");
    }
});
async function redirectIfLoggedIn() {
    const isAuthPage =
        document.body.classList.contains("loginPage") ||
        document.body.classList.contains("titleBody");

    if (!isAuthPage) return;

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.log(error);
        return;
    }

    if (data.session) {
        window.location.replace("index.html");
    }
}

redirectIfLoggedIn();

window.addEventListener("pageshow", redirectIfLoggedIn);
function closeToForm() {
    document.querySelector(".formToReadBox").style.display = "none";
}
async function addToReadBook() {
    const title = document.getElementById("toReadTitle").value;
    const author = document.getElementById("toReadAuthor").value;
    const imageSrc = document.getElementById("toReadImageSrc").value;

    const { data: { user }, error } = await supabaseClient.auth.getUser();

    if (error || !user) {
        console.log("No logged-in user:", error);
        return;
    }

    const { data, error: insertError } = await supabaseClient
    .from("books")
    .insert({
        user_id: user.id,
        title: title,
        author: author,
        image_url: imageSrc,
        status: "to_read"
    })
    .select()
    .single();

    if (insertError) {
        console.log("Error saving book:", insertError);
        return;
    }

    console.log("Book saved:", data);

    displayToReadBook(data);

    document.getElementById("toReadBookForm").reset();
    document.querySelector(".formToReadBox").style.display = "none";
}

function editEntry() {
    editingBook = true;
    document.getElementById("title").value = selectedBook.title;
    document.getElementById("author").value = selectedBook.author;
    document.getElementById("imageSrc").value = selectedBook.image_url;
    document.getElementById("rating").value = selectedBook.rating;
    document.getElementById("notes").value = selectedBook.notes;

    closeBookDesc();

    document.querySelector(".formBox").style.display = "block";
}