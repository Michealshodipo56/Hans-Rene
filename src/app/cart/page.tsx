import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { OrderRequest } from "@/components/order-request";
export const metadata = { title: "Your Request Bag — Hans & René", description:"Review a sweet selection and send an enquiry to Hans & René. No payment is taken on this site." };
export default function CartPage(){return <><Header/><main id="main" tabIndex={-1}><OrderRequest/></main><Footer/></>}
