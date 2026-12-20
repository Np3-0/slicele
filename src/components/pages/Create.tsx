import { useState, useEffect, type ChangeEvent } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import type { User } from "@supabase/supabase-js";
import type UserData from "../../types/UserData";
import { checkUserStatus } from "../../utils/checkUserStatus";
import Background from "../Background";
import Navbar from "../Navbar";
import InputGroup from "../InputGroup";
import DocPlusSVG from "../../assets/DocPlusSVG";
import { checkIfUserUploaded } from "../../utils/checkIfUserUploaded";
import { uploadPhotoToSupabase } from "../../utils/uploadPhotoToSupabase";
import { uploadObjToSupabase } from "../../utils/uploadObjToSupabase";

export default function Create() {

    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const navigate = useNavigate();
    const [formData, setFormData] = useState<{
        title: string,
        link: string,
        img: File | string | null;
        desc: string;
    }>({
        title: "",
        link: "",
        img: null,
        desc: "",
    });

    // auth check
    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            setIsLoading(false);
        };

        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setIsLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    // checks if db for user exists
    useEffect(() => {
        if (!user) return;
        let isCancel = false;

        const checkStatus = async () => {  
            const status = await checkUserStatus(user);
            if (isCancel) return;

            if (status == "missing") {
                navigate("/complete-profile");
            } else if (status == "error") {
                alert("An error occurred. Please try again later.");
            } else {
                setUserData(status);
            }
        }
        checkStatus();
        return () => { isCancel = true; };
    }, [user]);

    const handleFormUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (e.target.files) {
            const files = e.target.files;
            setFormData((data) => ({
                ...data,
                img: files[0]
            }));
            return;
        }

        setFormData((data) => ({
            ...data,
            [name]: value,
        }));
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formData.img || !(formData.img instanceof File) || !userData) return;

        // checks to make sure data is correct.
        if (formData.img.size >= 512000) {
            alert("Image is bigger than the maximum allowed size");
            return;
        } else if (!formData.link.startsWith("https://cad.onshape.com/documents/")) {
            alert("Your link is not in the correct form. Please follow the form in the link input.");
            return;
        }

        // check whether the user already uploaded today.
        const alreadyExists = await checkIfUserUploaded("posts", userData?.user_id);
        if (alreadyExists) {
            alert("You have already uploaded your submission today!");
            return;
        }

        // upload the photo online!
        const today = new Date().toISOString().slice(0, 10);
        const path = `${today}/${userData.user_id}.${formData.img.name.split('.').pop()}`;
        const imageRes = await uploadPhotoToSupabase("cad-photos", path, formData.img);
        if (imageRes != "success") {
            alert("An error occurred. Try again later.");
            return;
        }

        const payload = {
            ...formData,
            img: `${import.meta.env.VITE_STORAGE_URL}cad-photos/${path}`,
            user_id: userData.user_id,
            votes: 0,
            day: today,
        }
        
        const res = await uploadObjToSupabase("posts", payload);
        if (res == "success") {
            alert("Data uploaded!");
            navigate("/dashboard");
            return;
        }
        alert("An error occurred.");
    }

    if (isLoading || !userData) return <p className="text-2xl text-center text-paprika">Loading...</p>;

    return (
        <Background>
            <>
                <Navbar img={userData.img}/>
                <h1 className="text-paprika text-4xl text-center pt-24 lg:pt-36">Create</h1>
                <form className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6 flex flex-col justify-center gap-4" onSubmit={(e) => handleSubmit(e)}>
                    <InputGroup 
                        type="text"
                        name="title"
                        labelTitle="Title"
                        placeholder="Title here!"
                        value={formData.title}
                        onUpdate={(e) => handleFormUpdate(e)}
                    />

                    {/* Image upload, code repurposed from eosus. */}
                    <div className="w-full relative bg-carbon rounded-lg">
                        <img src="/gears_bg.png" className="object-cover"/>
                        <input 
                            type="file"
                            accept="image/*"
                            id="image-upload"
                            className="hidden"
                            onChange={(e) => handleFormUpdate(e)}    
                        />
                        <label 
                            htmlFor="image-upload"
                            className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        >
                            <div className="bg-floral bg-opacity-75 p-10 rounded-full shadow-lg transition-transform hover:scale-[1.1]">
                                <DocPlusSVG className="w-10 h-10"/>
                            </div>
                        </label>
                    </div>
                    <p className="text-silver mb-5">{formData.img instanceof File ? formData.img.name : "No file selected. Only images supported. Max file size 512kb."}</p>
                    
                    <InputGroup 
                        type="url"
                        name="link"
                        labelTitle="Link to CAD project"
                        placeholder="https://cad.onshape.com/documents/blahblahblah"
                        value={formData.link}
                        onUpdate={(e) => handleFormUpdate(e)}
                    />
                    <p className="text-silver mb-6">
                        Check our guidelines for uploading from Onshape <a className="underline decoration-4 hover:text-paprika transition-colors" href="/rules#onshape" target="_blank">here!</a>
                    </p>
                    <InputGroup 
                        type="text"
                        name="desc"
                        labelTitle="Description"
                        placeholder="Our rules page contains info on what should go here."
                        value={formData.desc}
                        onUpdate={(e) => handleFormUpdate(e)}
                    />
                    <button className="text-floral bg-paprika mx-auto justify-center py-4 px-8 rounded-lg cursor-pointer hover:scale-[1.1] transition-transform mt-8" type="submit">Upload Submission!</button>
                </form>
            </>
        </Background>
    )
}