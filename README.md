# Slicele

The daily CAD Game! Follow the prompt, create your own 3D-design, and rack up the most votes!


![Slicele image](slicele.png)

### [Try it out!](slicele.dev)

## About
Slicele was built as a way to have people improve their Computer-Aided Drafting (CAD) skills while also having a friendly competition from it! Coming from my experience as an FRC Mechanical Team Lead, the struggle of trying to get more than one person to actually take in interest in CAD is real, because it is overly complex and not enjoyable for some people. So, why not try to make it into a Wordle-ish game? People **love** wordle, after all.

### How it Works
Slicele is a React + Typescript website with TailwindCSS for styling, hosted on Cloudflare and built on Vite. For the backend, all data (such as prompts, users, and posts) are stored in Supabase. When a user first gets to the website, they are prompted to sign in, where Supabase then sends a magic link to their account. *Please note that supabase has a limit of 2 sign ins an hour for my plan, so there might be some issues with this.* 
<br><br>
Once a user creates an account, they finish putting in their profile details (which creates a SQL row with their data) and then make it to the dashboard page! Here, users see today's prompt, all of today's submissions, and the amount of time that is left.
![dashboard photo](dashboard.png)
<br><br>
Each post contains a title, image, a link to the onshape project, and a description. Users can then vote on whichever post they feel is the best (**EXCEPT THEIR OWN**), and the leading post is highlighted in gold! 
<br><br>
Other than the dashboard page, users can create posts on the create page. They are only able to create one post a day, and they must supply all of the info mentioned previously. Once they submit, their photo is uploaded into supabase's storage following the format `date/id`, so it is easier to query.
<br><br>
There is also the archive page, which hosts all of the posts from the past week. Due to storage constraints on the free tier, I can not permanently store data. However, since all projects are stored on Onshape anyways, users do not lose any of their actual 3D designs.
<br><br>
Lastly, there is the profile page, which shows their posts and personal information. You get there by clicking the auto-generated profile picture on the navbar. Users can view their posts from the past week, update their personal info, log out, or delete their accounts.

### Backend
For the app to run smoothly, I also developed a Python FastAPI that is hosted via a Cloudflare Worker so it can interface with my Supabase Database. To see the code, check it out [here!](https://github.com/Np3-0/slicele-backend) Firstly, the API handles account deletion to avoid revealing my secret key. When the user clicks the delete profile button, the front end starts by deleting their images and posts (since they both have user_id's built in), before querying the API with their access token. It checks to make sure the account exists, before deleting their SQL row and authentication data, before finally signing the user out on their local session. 
<br><br>
Additionally, the backend is responsible for running the daily task of removing old data. Utilizing the scheduled function in a Cloudflare Worker (and having a CRON trigger in the dashboard), we can get a function that will automatically run at a specific time, which is midnight UTC in this case. This function goes through the image storage and posts, where it deletes anything that was made a week ago. 


### Running Locally
**Disclaimer: This is a lot of work. If you do not feel like it, just go to [slicele.dev](slicele.dev) and try it out!**
1. Clone this repo and the [backend!](https://github.com/Np3-0/slicele-backend) **Due to some issues with the packages behind the backend, it is recommended to have it on your main (C on windows) drive.**
2. Navigate to the frontend and then run `npm i` to install all of the packages for it. 
3. Navigate to the backend and run `uv sync` to install its packages. 
4. If your standard localhost port is not 5173, add in the correct link under allow_origins here:
```app.add_middleware(
    CORSMiddleware,
    allow_headers=["Authorization"],
    allow_methods=["DELETE"],
    allow_origins=["localhost:5173", "slicele.dev"] #here
)
```
5. Create a supabase project! You need to have **Database**, **Authentication**, and **Storage** set up. For authentication, make sure the Site URL under URL Configuration is correct! 
6. Create 3 tables in the database (posts, users, and prompts) and 2 folders in storage (cad-photos and profile_photos). **Please follow the format in PostData, userData, and PromptData for the table columns.**
7. Get 32 randomly generated profile pictures (named 1.png, 2.png, etc) to put in the profile_photos folder. I got mine [here]([https://identicons.io/]).
8. Now, create the RLS policies for each table. For posts, authenticated users should be able to votes on other's posts, delete their own posts, upload data, and read all data. For the column privileges (for posts only), voters and votes should be the only ones that can be updated. For users, users can create their own rows, insert their own data if their user_id matches, and only view their data. For prompts, read access is for all users. You can also find the prompts in this github repo!
9. For cad-photos, set the file type to image/*, and the RLS policy for only authenticated users to upload.
10. Get the env values. You can get your publishable and secret key in the API keys menu of supabase, while you can get the url by clicking the connect button. The storage url is the regular url with `/storage/v1/object/public/` added to it. Lastly, your API URL is whatever it is running locally on!
11. Put these values in the front and backend. For the frontend, include `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_STORAGE_URL`, and `API_URL`. For the backend, swap the API URL with the secret key, and drop `'VITE_'` from the front of each key.
12. Run! You can run the backend with `uv run pywrangler dev`, and the frontend with `npx cf dev`!

### Acknowledgements
* [Supabase](https://supabase.com/)
* [Cloudflare Domain Hosting and Workers](https://www.cloudflare.com/)
* [Claude](https://claude.ai), for troubleshooting
* [Wordle!](https://www.nytimes.com/games/wordle/index.html) If not for wordle, this entire genre would not exist.
* [alex](https://alexradu.co/), for getting me to work consistently!

### AI Disclaimer
Artificial intelligence was utilized for troubleshooting errors relating to database permissions, API queries, and matching types for TypeScript. All prompts were thought of and created by hand.

### Enjoy!
by nate (np3)
<br>This project was made for Hack Club Phantom!

Shield: [![CC BY-NC-SA 4.0][cc-by-nc-sa-shield]][cc-by-nc-sa]

This work is licensed under a
[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License][cc-by-nc-sa].

[![CC BY-NC-SA 4.0][cc-by-nc-sa-image]][cc-by-nc-sa]

[cc-by-nc-sa]: http://creativecommons.org/licenses/by-nc-sa/4.0/
[cc-by-nc-sa-image]: https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png
[cc-by-nc-sa-shield]: https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg
