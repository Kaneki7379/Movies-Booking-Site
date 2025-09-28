const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Movie = require('./models/Movie');

dotenv.config();
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error(err));

const movies = [
    {
        title: "Avengers: Endgame",
        description: "The Avengers assemble to reverse Thanos' actions and restore balance to the universe.",
        posterUrl: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg",
        releaseDate: new Date("2019-04-26")
    },
    {
        title: "Inception",
        description: "A skilled thief is given a chance at redemption if he can successfully perform an inception.",
        posterUrl: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
        releaseDate: new Date("2010-07-16")
    },
    {
        title: "The Dark Knight",
        description: "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos.",
        posterUrl: "https://m.media-amazon.com/images/I/51EbJjlV3XL._AC_.jpg",
        releaseDate: new Date("2008-07-18")
    },
    {
        title: "Interstellar",
        description: "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
        posterUrl: "https://m.media-amazon.com/images/I/71n58uYpPFL._AC_SY679_.jpg",
        releaseDate: new Date("2014-11-07")
    },
    {
        title: "Spider-Man: No Way Home",
        description: "Peter Parker seeks help from Doctor Strange to restore his secret identity after it’s revealed.",
        posterUrl: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
        releaseDate: new Date("2021-12-17")
    }
];

const seedMovies = async () => {
    try {
        await Movie.deleteMany(); // Clear existing movies
        await Movie.insertMany(movies);
        console.log("Movies seeded successfully");
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedMovies();
