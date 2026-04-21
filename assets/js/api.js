document.querySelectorAll(".enquiryForm").forEach(function(form) {

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = form.querySelector('[name="name"]').value.trim();
        let phone = form.querySelector('[name="phone"]').value.trim();
        let email = form.querySelector('[name="email"]').value.trim();
        let city = form.querySelector('[name="city"]').value.trim();
        let qualification = form.querySelector('[name="qualification"]').value;
        let message = form.querySelector('[name="message"]').value.trim();
        let course = form.querySelector('[name="course"]').value;

        // ✅ Basic validation
        if (!name || !phone) {
            alert("Please fill required fields");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            alert("Enter valid phone number");
            return;
        }

        let params = new URLSearchParams(window.location.search);

        let utmsrc = params.get("utm_source");
        let utmmedium = params.get("utm_medium");
        let utmcampaign = params.get("utm_campaign");

        let submitBtn = form.querySelector("button[type='submit']");
        submitBtn.disabled = true;
        submitBtn.innerText = "Submitting...";

        fetch("https://lcapi.tutopiacrm.in/api/data/collect_data", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "DATA_KEY": "b77a5c561934e089STVa54e08c5619"
            },
            body: JSON.stringify([
                {
                    candidate_name: name,
                    candidate_number: phone,
                    email_id: email,
                    class_name: qualification,
                    college_id: 8,
                    college_name: "Jk", // ✅ fixed
                    location: message,
                    postal_code: "",
                    query: city,
                    source: "Google Search",
                    enquiry_type: "",
                    utm_Source: utmsrc || "",
                    data_provider: "DW",
                    entry_by: "9998887771",
                    extra_fields: {
                        Course: course, // ✅ dynamic
                        UTM_Medium: utmmedium || "",
                        UTM_Campaign: utmcampaign || "",
                        UTM_Url: window.location.href,
                        Page_url: window.location.pathname,
                        Data_Source: "Website Form"
                    }
                }
            ])
        })
        .then(res => res.json())
        .then(data => {

            submitBtn.disabled = false;
            submitBtn.innerText = "Submit";

            if (data.status == 200 || data.error == 0) {
                window.location.href = "thankyou.html";
            } else {
                alert("Form submission failed!");
                console.log(data);
            }
        })
        .catch(err => {

            submitBtn.disabled = false;
            submitBtn.innerText = "Submit";

            alert("Something went wrong!");
            console.log(err);
        });

    });

});