import Background from "../Background";
import ButtonLink from "../ButtonLink";

export default function Privacy() {
    return (
        <Background>
            <>
                <h1 className="text-paprika text-4xl text-center pt-24 lg:pt-36 mb-12">Privacy Policy of Slicele</h1>
                <div className="font-sans text-silver text-center text-lg mx-16">
                    <p className="mb-6">
                        Slicele operates the Website slicele.dev, which provides the SERVICE, or the daily 3D-design competition.<br />
                    </p>
                    <p className="mb-6">
                        This page is used to inform website visitors regarding our policies with the collection, use, and disclosure of Personal Information if anyone decided to use slicele.dev. 
                        If you choose to use our Service, then you agree to the collection and use of information in relation with this policy. The Personal Information that we collect are used for providing and improving the Service. We will not use or share your information with anyone except as described in this Privacy Policy.
                        The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which is accessible at slicle.dev/terms, unless otherwise defined in this Privacy Policy.
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Information Collection and Use</h1>
                    <p className="mb-6">
                        For a better experience while using our Service, you are required to provide us with certain personally identifiable information, including email and a username. We do not track any other information. 
                        The information that we collect will be used to contact or identify you.
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Log Data</h1>
                    <p className="mb-6">
                        We want to inform you that whenever you visit our Service, we collect information that your browser sends to us that is called Log Data. 
                        This Log Data may include information such as your computer's Internet Protocol (“IP”) address, browser version, pages of our Service that you visit, the time and date of your visit, the time spent on those pages, the actions you perform as a part of our service, and other statistics.
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Service Providers</h1>
                    <p className="mb-6">
                        We may employ third-party companies and individuals for facilitating our service; providing the service on our behalf, performing service-related services; or for assisting in service analysis.
                        We want to inform our Service users that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
                        Mainly, <span className="text-paprika">Supabase</span> is used for storing user's data, including their email, username, post data (including images), and more. For more information on how this data is used, please look at Supabase's 
                        <a className="text-paprika hover:underline decoration-4" href="https://supabase.com/legal/customer-resources/data-processing-addendum"> Data Processing Addendum</a>
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Security</h1>
                    <p className="mb-6">
                        We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. 
                        But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Links to Other Sites</h1>
                    <p className="mb-6">
                        Our Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. 
                        Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites. 
                        We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Children's Privacy</h1>
                    <p className="mb-6">
                        Our Services do not address anyone under the age of 13. We do not knowingly collect personal identifiable information from children under 13. 
                        In the case we discover that a child under 13 has provided us with personal information, we immediately delete this from our servers. 
                        If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.
                    </p>
                    <h1 className="text-paprika text-2xl font-bold mb-6">Contact us</h1>
                    <p className="mb-6">
                        If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at file.np3@proton.me.
                    </p>
                </div>

                <ButtonLink text="Go Home!" onClick="/"/>
                <div className="pb-12"></div>
            </>
        </Background>
    );
}