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


    //? Update 
    // const updateProfile = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         dateOfBirth: "20007-11-25T18:07:12.899Z",
    //         bio: "A Web Developer",
    //     },
    //     select: {
    //         id: true,
    //         bio: true,
    //         user: {
    //             select: {
    //                 name: true,
    //                 email: true,
    //             }
    //         }
    //     }
    // });

    // console.dir(updateProfile, { depth: Infinity });


    //? Delete posts 

    // const deletePost = await prisma.post.delete({
    //     where: {
    //         id: 2,
    //     },
    //     include: {
    //         author: true,
    //     }
    // })
    // console.dir(deletePost, { depth: Infinity });

    // const create posts 
    // const createdPost = await prisma.post.create({
    //     data: {
    //         title: "This is post title",
    //         authorId: 2,
    //     }
    // });
    // console.log(createdPost);

    //? get all posts 
    // const posts = await prisma.post.findMany({
    //     include: {
    //         author: true
    //     }
    // })
    // console.log(posts);


}

run()