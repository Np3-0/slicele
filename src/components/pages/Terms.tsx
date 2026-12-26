import Background from "../Background";
import ButtonLink from "../ButtonLink";

export default function Terms() {
    return (
        <Background>
            <>
                <h1 className="text-paprika text-4xl text-center pt-24 lg:pt-36 mb-12">Terms of Service</h1>
                <div className="font-sans text-silver text-center mx-16 text-lg space-y-4">
                    <p>This document governs the use of our website, and any other related agreement or or legal relationship with us in a legally binding way. You must read this document carefully.</p>
                    <p>Our website is provided by the administrator, nate, whom you can contact at:<br />file.np3@proton.me</p>
                    
                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Terms of Use</h1>
                    <p>Unless stated otherwise, the terms in this section apply generally when using our website. Specific or additional conditions may apply in certain situations and are noted in this document.</p>
                    <p>By using our website, you confirm that you are over the age of 13; you are not in a country subject to a government embargo from the USA, or that has been designated as a &ldquo;terrorist-supporting&rdquo; country; or that you are not listed on any government list of prohibited or restricted parties.</p>

                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Account Registration</h1>
                    <p>To use the service, you may register an account by providing complete and truthful information. You are responsible for keeping your login credentials confidential and for all activities under your account. Notify us immediately if you believe your account has been compromised. We reserve the right to suspend or delete accounts that are inappropriate, offensive, or in violation of these and any other terms mentioned on our rules page.</p>

                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Content and Intellectual Property</h1>
                    <p>All content posted to this website is created by other users, including yourself. By posting, you are agreeing to let other users view, edit, and potentially create derivative works from your ideas. If you want to create a derivative work that costs money, you need written permission of the user. Additionally, you are allowed to take the premise of slicele for another project, as long as you have written permission, and that it is free. Generally, you may not copy, modify, sell, or create derivative works from it without our written permission. Exceptions apply where explicitly stated or permitted by law.</p>

                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Acceptable Use</h1>
                    <p>Our website may only be used within the scope of what these terms and applicable law permit. You are solely responsible for ensuring your use does not violate any laws, regulations, or third-party rights.</p>
                    <p>Slicele revolves around the creation of unique projects by the user. By using the website, you agree to not claim another's work as your own; to not exploit the system in order to get a higher ranking; and to not reveal personal information of another user. Please look at our rules page for more information.</p>
                    
                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">User Rights</h1>
                    <h1 className="text-paprika text-xl text-center my-8 font-semibold">Right of Withdrawal</h1>
                    <p>If a user wishes to withdraw from using slicle, they can delete their account in the profile page. Doing so deletes all data that is stored about them. Additionally, all data regarding posts are deleted a week after the prompt's publishing, which includes a user's posts.</p>
                    
                    <h1 className="text-paprika text-xl text-center my-8 font-semibold">Liability and Indemnification</h1>
                    <p>We limit our liability to the maximum extent permitted by applicable law.</p>
                    <p>You agree to indemnify us from any claims arising from your culpable violation of these terms or third-party rights related to your use of the service, to the extent allowed by law.</p>
                    <p>Unless explicitly stated otherwise, you cannot claim damages against us except where damages affect life, health, or physical integrity, arise from breach of significant contractual obligations, or result from intentional or gross negligence.</p>

                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Common Provisions</h1>
                    <h1 className="text-paprika text-xl text-center my-8 font-semibold">No waiver</h1>
                    <p>Our failure to assert any right or provision under these terms does not waive that right or provision. No waiver will constitute a continuing waiver of such term or any other term.</p>
                    
                    <h1 className="text-paprika text-xl text-center my-8 font-semibold">Service Interruption</h1>
                    <p>To maintain the best service level, we reserve the right to interrupt the service for maintenance, updates, or other changes.</p>
                    <p>We may suspend or discontinue the service within legal limits. If discontinued, we will assist you in withdrawing or deleting one's personal data and respect your rights.</p>
                    <p>The service may be unavailable due to events beyond our reasonable control, such as infrastructure breakdowns or blackouts. We do utilize 3rd party providers for our infrastructure such as Supabase and Cloudflare.</p>
                    
                    <h1 className="text-paprika text-xl text-center my-8 font-semibold">Service Reselling</h1>
                    <p>You may not reproduce, duplicate, copy, sell, or exploit any part of our website or its service without our express written permission, granted either directly or through a legitimate reselling program.</p>

                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Privacy Policy</h1>
                    <p>For information on the use of personal data, you can refer to our website&rsquo;s privacy policy.</p>
                    
                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Privacy Policy</h1>
                    <p>We reserve the right to modify these terms at any time. Such changes will only affect the relationship with you from the date communicated onwards.</p>
                    <p>Your continued use of the service will signify your acceptance of the revised terms. If you do not wish to be bound by the changes, you must stop using the service and terminate the agreement. The applicable previous version will govern the relationship prior to your acceptance.</p>
                    <p>If legally required, we will notify you in advance of when the modified terms will take effect.</p>

                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Governing law and Jurisdiction</h1>
                    <p>This website is governed under United States Federal Law, meaning users have basic consumer's protection. If you are based in a different country with different laws, those protections apply to you.</p>
                    
                    <h1 className="text-paprika text-2xl text-center my-12 font-semibold">Governing law and Jurisdiction</h1>
                    <p>The European Commission provides an online platform for alternative dispute resolution for disputes arising from online contracts. European consumers or consumers based in Norway, Iceland, or Liechtenstein can use this platform via the following link: https://ec.europa.eu/consumers/odr</p>
                    <p>All disputes are to be settled privately with the site administrator. If there is a breach caused by a service provider, you exempt slicele from all fault.</p>
                    <h2>CONTACT</h2>
                    <p>All communications regarding the use of our website must be sent using the contact information provided in this document:<br />
                        Nate<br />
                        file.np3@proton.me</p>
                </div>

                <ButtonLink text="Go Home!" onClick="/"/>
                <div className="pb-12"></div>
            </>
        </Background>
    )
}