import RequestForm from "./components/RequestForm";
export default function Page() {
return (
<main style={{ padding: "24px", maxWidth: "600px", margin: "0 auto" }}>
<h1>Library Book Request</h1>
<p>Please fill in the form below to request a book.</p>
  <RequestForm />
</main>
);
}