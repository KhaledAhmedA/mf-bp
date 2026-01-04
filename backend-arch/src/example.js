import { initDatabase } from "./db/init.js";
import { Post } from "./db/models/post.js";



await initDatabase();


const post = new Post({
    title:"Hello Mongoose",
    author:"Khaled Ahmed",
    contents:"this is content of first post of posts from mongoose",
    tegs:['mongodb','mongoose']
})


await post.save();

const createPost = await post.save()

await Post.findByIdAndUpdate(createPost._id,{
    $set:{title:"Hello Again, updated"},
})


const posts = await Post.find();
console.log(posts);