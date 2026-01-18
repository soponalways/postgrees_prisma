import { prisma } from "./lib/prisma";

async function run() {
    // * create user 
    // const user = await prisma.user.create({
    //     data: {
    //         name: "Sopon islam",
    //         email: "soponislam132s@gmail.com"
    //     }
    // });
    // console.log("created Users", user);

    //* Create Post 
    // const createdPost = await prisma.post.create({
    //     data: {
    //         title: "Learning Web Devlopment",
    //         content: "This post is for learning web development for every new tech enthustic",
    //         authorId: 2
    //     }
    // });

    // console.log("Created Post", createdPost);

    // ? Create Profile 

    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: "love with sopon",
    //         userId: 1
    //     }
    // })

    // console.log("Created Profile", createdProfile);

    //? Get all users 
    // const users = await prisma.user.findMany({
    //     // include: {
    //     //     posts: true,
    //     //     profile: true
    //     // },

    //     select: {
    //         id: true,
    //         name: true,
    //         email: true,
    //         posts: true,
    //         profile: true
    //     }
    // });
    // console.dir(users, { depth: Infinity });

}

run()