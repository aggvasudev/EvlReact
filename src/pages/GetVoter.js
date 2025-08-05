import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import DropdownWithFilter from "../components/filter";
import Layout from "./Layout";

import Select from "react-select";
import { useLoading } from "../contexts/LoadingContext";

// import Dropdown from '../components/Dropdown';
// import GetVoterPay from './GetVoterPay';
// import NextComponent from './NextComponent';

function GetVoter() {
      const { showLoader, hideLoader, isLoading } = useLoading();
  const [selectedValue, setSelectedValue] = useState("");

  const [selectedDiv, setSelectedDiv] = useState("");

  const [tehsils, setTehsils] = useState([]);

  const [selectedPatwar, setSelectedPatwar] = useState("");
  const [fid, setSelectedfid] = useState("");

  const [selectedPatwar1957, setSelectedPatwar1957] = useState("");

  const [selectedPatwar1971, setSelectedPatwar1971] = useState("");

  const [selectedPatwar2008, setSelectedPatwar2008] = useState("");

  const [selectedTehsil, setSelectedTehsil] = useState("");

  const [selectedTehsil1957, setSelectedTehsil1957] = useState("");

  const [selectedTehsil1971, setSelectedTehsil1971] = useState("");

  const [selectedTehsil2008, setSelectedTehsil2008] = useState("");

  const [selectedpurpose, setSelectedpurpose] = useState("");

  const [tehsilValue, setTehsilValue] = useState("");
  const [patwar, setPatwar] = useState([]);
  const [votername, setVotername] = useState([]);

  const [mohalla, setMohalla] = useState([]);

  const [familDetails, setFamilDetails] = useState([]);

  const [familDetails1957, setFamilDetails1957] = useState([]);

  const [familDetails1971, setFamilDetails1971] = useState([]);
  const [familDetails2008, setFamilDetails2008] = useState([]);

  const [voterDetails, setvoterDetails] = useState([]);

  const [voterDetails1957, setvoterDetails1957] = useState([]);

  const [voterDetails1971, setvoterDetails1971] = useState([]);

  const [voterDetails2008, setvoterDetails2008] = useState([]);

  const [selectedVoter, setSelectedVoter] = useState("");

  const [selectedVoter1957, setSelectedVoter1957] = useState("");

  const [selectedVoter1971, setSelectedVoter1971] = useState("");

  const [selectedMohalla, setSelectedMohalla] = useState("");

  const [selectedSinorParent, setselectedSinorParent] = useState("");

  const [selectedSinorParent1957, setselectedSinorParent1957] = useState("");

  const [selectedSinorParent1971, setselectedSinorParent1971] = useState("");

  const [selectedRelationship, setSelectedRelationship] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

  // const [selectedOption, setSelectedOption] = useState(null);
  const [selectedMohalla1957, setSelectedMohalla1957] = useState("");

  const [selectedfamilyId1957, setSelectedfamilyId1957] = useState("");

  const [selectedfamilyId1951, setSelectedfamilyId1951] = useState("");

  const [selectedMohalla1971, setSelectedMohalla1971] = useState("");
  const [selectedMohalla2008, setSelectedMohalla2008] = useState("");

  const [selectedfamilyId1971, setSelectedfamilyId1971] = useState("");

  const [selectedfamilyId2008, setSelectedfamilyId2008] = useState("");

  const [inputValue, setInputValue] = useState("");

  const [district, setDistrict] = useState([]);

  const [district1971, setDistrict1971] = useState([]);

  const [selectedDistricts, setselectedistricts] = useState("");

  const [selectedDistricts1957, setselectedistricts1957] = useState("");

  const [selectedDistricts1971, setselectedistricts1971] = useState("");

  const [selectedconsituency1971, setselectedconsituency1971] = useState("");

  const [consituency, setconsituency] = useState([]);

  const [consituency1971, setconsituency1971] = useState([]);

  const [conn, setconn] = useState([]);

  const [selectedconsituency, setselectedconsituency] = useState("");

  const [selectedconsituency1957, setselectedconsituency1957] = useState("");

  const [sinorParent, setSinorParent] = useState([]);

  const [tehsils1957, setTehsils1957] = useState([]);
  const [tehsils1971, setTehsils1971] = useState([]);

  const [patwar1957, setPatwar1957] = useState([]);
  const [patwar1971, setPatwar1971] = useState([]);

  const [mohalla1957, setMohalla1957] = useState([]);

  const [mohalla1971, setMohalla1971] = useState([]);

  const [houseno, sethouseno] = useState([]);

  const [selectedhouseno, setSelectedhouseno] = useState("");

  const [selectedhouseno1957, setSelectedhouseno1957] = useState("");

  const [selectedhouseno1971, setSelectedhouseno1971] = useState("");
  const [houseno1971, sethouseno1971] = useState([]);

  // AMAN's code
  const [district2008, setDistrict2008] = useState([]);
  const [selectedhouseno2008, setSelectedhouseno2008] = useState("");
  const [houseno2008, sethouseno2008] = useState([]);
  const [mohalla2008, setMohalla2008] = useState([]);
  const [patwar2008, setPatwar2008] = useState([]);
  const [tehsils2008, setTehsils2008] = useState([]);
  const [selectedconsituency2008, setselectedconsituency2008] = useState("");
  const [consituency2008, setconsituency2008] = useState([]);
  const [selectedDistricts2008, setselectedistricts2008] = useState("");
  const [parent2008, setparent2008] = useState([]);
  const [voter2008, setvoter2008] = useState([]);
  const [selectedVoter2008, setSelectedVoter2008] = useState("");
  const famil2008 = selectedfamilyId2008;

  var email;
  var full_name;

  full_name = sessionStorage.getItem("firstName");
  email = sessionStorage.getItem("emailId");

  //var familyDetails1957details=familDetails1957;
  //console.log(familyDetails1957details)

  
  const [options1971, setOptions1971] = useState([]);

  const options71 = voterDetails1971.map((detail) => ({
    value: detail.familyID,
    label: detail.electrolname, // Using electrolname instead of votername
  }));

  useEffect(() => {
    const options1971 = voterDetails1971.map((detail) => ({
      value: detail.familyID,
      label: detail.electrolname,
    }));
    setOptions1971(options1971);
  }, [voterDetails1971]);

  const [options1957, setOptions1957] = useState([]);

  const options = voterDetails.map((detail) => ({
    value: detail.familyID,
    label: detail.electrolname, // Using electrolname instead of votername
  }));

  useEffect(() => {
    const options1957 = voterDetails1957.map((detail) => ({
      value: detail.familyID,
      label: detail.electrolname,
    }));
    setOptions1957(options1957);
  }, [voterDetails1957]);

  console.log("otption", options1957);

 const handleditrict = async (event) => {
  setselectedistricts1957(event);
  setSelectedVoter("select voter");
  setSelectedTehsil1957("");
  setSelectedPatwar1957("");

  console.log(selectedDistricts1957);

  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    const formdata = new FormData();
    formdata.append("ditrict", event);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/district1957",
      requestOptions
    );
    const result = await response.json();
    setconsituency(result);
    console.log(consituency);
  } catch (error) {
    console.error("Error in district change:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handleconsitituency1957 = async (event) => {
  setSelectedMohalla1957("");
  setselectedconsituency1957(event);

  console.log(selectedconsituency1957);
  setselectedconsituency1957(event);
  console.log(selectedconsituency1957);

  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    const formdata = new FormData();
    let cleanedEvent = event.replace(/,/g, "");
    formdata.append("consituency", cleanedEvent);
    let cleanedDistricts = selectedDistricts1957.replace(/,/g, "");
    formdata.append("district", cleanedDistricts);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/constituency1957",
      requestOptions
    );
    const result = await response.json();
    setTehsils1957(result);
  } catch (error) {
    console.error("Error in constituency change:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handletehsil1957 = async (event) => {
  console.log(event);

  setSelectedVoter("select voter");
  setSelectedPatwar1957("");
  setSelectedMohalla1957("");
  let cleanedtehsil = event;
  setSelectedTehsil1957(cleanedtehsil);

  console.log(selectedTehsil1957);
  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    const formdata = new FormData();
    formdata.append("tehsil", event);
    formdata.append("consituency", selectedconsituency1957);
    formdata.append("district", selectedDistricts1957);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/tehsil1957",
      requestOptions
    );
    const result = await response.json();
    setPatwar1957(result);
  } catch (error) {
    console.error("Error in tehsil change:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handpatwar1957 = async (event) => {
  console.log(event);

  setSelectedVoter("select voter");
  setSelectedPatwar1957("");
  setSelectedMohalla1957("");
  setSelectedPatwar1957(event);

  console.log(selectedTehsil);
  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    const formdata = new FormData();
    formdata.append("patwari", event);
    formdata.append("tehsil", selectedTehsil1957);
    formdata.append("consituency", selectedconsituency1957);
    formdata.append("district", selectedDistricts1957);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/patwari1957",
      requestOptions
    );
    const result = await response.json();
    setMohalla1957(result);
  } catch (error) {
    console.error("Error in patwar change:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handmohalla1957 = async (event) => {
  console.log(event);

  setSelectedMohalla1957(event);

  console.log(selectedTehsil);
  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    const formdata = new FormData();
    formdata.append("patwari", selectedPatwar1957);
    formdata.append("tehsil", selectedTehsil1957);
    formdata.append("consistency", selectedconsituency1957);
    formdata.append("district", selectedDistricts1957);
    formdata.append("mohalla", event);

    sessionStorage.setItem("patwari1957", selectedPatwar1957);
    sessionStorage.setItem("tehsil1957", selectedTehsil1957);
    sessionStorage.setItem("consistency1957", selectedconsituency1957);
    sessionStorage.setItem("district1957", selectedDistricts1957);
    sessionStorage.setItem("mohalla1957", event);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/familyDetails1957",
      requestOptions
    );
    const result = await response.json();
    setFamilDetails1957(result);
    setvoterDetails1957(result);
  } catch (error) {
    console.error("Error in mohalla change:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlevoternameChange1957 = (selectedOption) => {
  setSelectedVoter1957(selectedOption.label);
  setSelectedfamilyId1957(selectedOption.value);
  sessionStorage.setItem("familyId1957", selectedOption.value);
  console.log(selectedVoter1957);
  console.log(selectedOption.value);

  // Do any other logic you need with the selected option
  console.log(selectedOption.label);
  sessionStorage.setItem("valuevoterName1957", selectedOption.label);

  // Call the API function with loader
  try {
    showLoader(); // Show loader before API call
    secondvotername1957();
  } catch (error) {
    console.error("Error in voter name change 1957:", error);
  } finally {
    hideLoader(); // Hide loader when done
  }
};


const handlehouseno1957 = async (event) => {
  const value = event;
  setSelectedhouseno1957(value);

  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");

    const formdata = new FormData();
    formdata.append("tehsil", selectedTehsil);
    formdata.append("patwari", selectedPatwar);
    formdata.append("mohallal", sessionStorage.getItem("mohallalvalue"));
    formdata.append("houseNo", value);

    sessionStorage.setItem("tehsilvalue", selectedTehsil);
    sessionStorage.setItem("patwarivalue", selectedTehsil);
    sessionStorage.setItem("tehsilvalue", selectedTehsil);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };

    if (tehsils != null && patwar != null && mohalla != null) {
      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/gethouse",
        requestOptions
      );
      const result = await response.json();
      setFamilDetails1957(result);
    } else {
      alert(formdata);
    }
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const secondvotername1957 = async () => {
  try {
    showLoader(); // Show loader before API call

    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    const formdata = new FormData();
    formdata.append("familyId", sessionStorage.getItem("familyId1957"));
    formdata.append("voterName", sessionStorage.getItem("valuevoterName1957"));

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/getfamilyDetailsById1957",
      requestOptions
    );
    const result = await response.json();
    setFamilDetails1957(result);

    console.log(familDetails1957);
    setSelectedfamilyId1957(result[0].familyID);
    sessionStorage.setItem("familyId1957", result[0].familyID);
  } catch (error) {
    console.error("Error in second voter name:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handleparentname = async (event) => {
  const selectedValues = event;

  // Split the selected value by comma to get id and relationship separately
  const [id, relationship] = selectedValues.split(",");
  const famid = id;
  const rel = relationship;
  setselectedSinorParent(rel);
  try {
    selectedSinorParent1957(rel);
  } catch (error) {}
  //  setSelectedRelationship(relationship);

  console.log(rel);

  try {
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");

    const formdata = new FormData();
    formdata.append("familyId", famid);
    formdata.append("relationship", rel);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    if (requestOptions != null) {
      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/findByparent",
        requestOptions
      );
      const result = await response.json(); // Assuming the response is JSON

      setFamilDetails(result);
      try {
        // setselectedSinorParent
        setselectedSinorParent1957(rel);
      } catch (error) {}
    } else {
      alert(formdata);
    }
  } catch (error) {
    console.error(error);
    // Handle synchronous errors here if needed
  }
};

  const handletehsil = (event) => {
  setSelectedTehsil(event.target.value);
  console.log(selectedPatwar);

  setFamilDetails([]);
  setSelectedMohalla("");
  setSelectedhouseno("");
};

const handlePatwarChange = (event) => {
  setSelectedPatwar(event.target.value);
  console.log(selectedPatwar);
  setFamilDetails([]);
  setSelectedMohalla("");
};

const handlemohallaChange = async (event) => {
  const value = event;
  
  try {
    showLoader(); // Show loader before API call
    
    sessionStorage.setItem("mohallalvalue", value);
    setSelectedMohalla(sessionStorage.getItem("mohallalvalue"));
    console.log(selectedMohalla);

    await mohallamethod(); // Wait for the API call to complete
  } catch (error) {
    console.error("Error in mohalla change:", error);
  } finally {
    hideLoader(); // Hide loader when done
  }
};

const handlevoternameChange = (selectedOption) => {
  setSelectedVoter(selectedOption.label);
  sessionStorage.setItem("familyId", selectedOption.value);
  console.log(selectedVoter);
  console.log(selectedOption.value);

  setSelectedfamilyId1951(selectedOption.value);
  console.log(selectedOption.label);
  sessionStorage.setItem("valuevoterName", selectedOption.label);

  // If secondvotername() makes an API call, wrap it with loader
  try {
    showLoader();
    secondvotername();
  } catch (error) {
    console.error("Error in voter name change:", error);
  } finally {
    hideLoader();
  }
};

const handlehouseno = async (event) => {
  const value = event;
  setSelectedhouseno(value);

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");

    const formdata = new FormData();
    formdata.append("tehsil", selectedTehsil);
    formdata.append("patwari", selectedPatwar);
    formdata.append("mohallal", sessionStorage.getItem("mohallalvalue"));
    formdata.append("houseNo", value);

    sessionStorage.setItem("tehsilvalue", selectedTehsil);
    sessionStorage.setItem("patwarivalue", selectedTehsil);
    sessionStorage.setItem("tehsilvalue", selectedTehsil);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    if (tehsils != null && patwar != null && mohalla != null) {
      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/gethouse",
        requestOptions
      );
      const result = await response.json();
      setFamilDetails(result);
    } else {
      alert(formdata);
    }
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlepurposechange = (event) => {
  const value = event;
  sessionStorage.setItem("purposedocs", value);
  setSelectedpurpose(value);
};

  const secondvotername = async () => {
    try {
      const myHeaders = new Headers();
      myHeaders.append(
        "Authorization",
        "Bearer " + sessionStorage.getItem("token")
      );
      myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
      const formdata = new FormData();
      formdata.append("familyId", sessionStorage.getItem("familyId"));
      formdata.append("voterName", sessionStorage.getItem("valuevoterName"));
      formdata.append("tehsil", selectedTehsil);
      formdata.append("patwari", selectedPatwar);
      formdata.append("mohallal", sessionStorage.getItem("mohallalvalue"));
      const requestOptions = {
        method: "POST",
        body: formdata,
        headers: myHeaders,
        redirect: "follow",
      };
      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetailsById",
        requestOptions
      );
      const result = await response.json(); // Assuming the response is JSON
      //  setFamilDetails(result);
      setFamilDetails(result.familyResponse);
      setSelectedfamilyId1951(result.uniqueFamilyId);

      sessionStorage.setItem("familyId", result.uniqueFamilyId);

      //setSinorParent(result.relationship);
    } catch (error) {}
  };

  const mohallamethod = async () => {
    try {
      const myHeaders = new Headers();
      myHeaders.append(
        "Authorization",
        "Bearer " + sessionStorage.getItem("token")
      );
      myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
      const formdata = new FormData();
      formdata.append("tehsil", selectedTehsil);
      formdata.append("patwari", selectedPatwar);
      formdata.append("mohallal", sessionStorage.getItem("mohallalvalue"));

      sessionStorage.setItem("tehsilvalue", selectedTehsil);
      sessionStorage.setItem("patwarivalue", selectedPatwar);
      //  sessionStorage.setItem("mohallalvalue",sessionStorage.getItem('mohallvalue'))

      sessionStorage.removeItem("familyId");

      sessionStorage.removeItem("valuevoterName", selectedTehsil);

      setSelectedVoter('');
      setSelectedfamilyId1951('');

      setSelectedhouseno('');
      setselectedSinorParent('');

      sessionStorage.setItem("tehsilvalue", selectedTehsil);

      const requestOptions = {
        method: "POST",
        body: formdata,
        headers: myHeaders,
        redirect: "follow",
      };
      if (tehsils != null && patwar != null && mohalla != null) {
        const response = await fetch(
          "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails",
          requestOptions
        );
        const result = await response.json(); // Assuming the response is JSON

        setFamilDetails(result);
        setvoterDetails(result);
      } else {
        alert(formdata);
      }
    } catch (error) {
      console.error(error);
      // Handle synchronous errors here if needed
    }
  };

  const secondMethods = async () => {
    // Function body of secondMethod
    // Add your logic here

    try {
      const myHeaders = new Headers();
      myHeaders.append(
        "Authorization",
        "Bearer " + sessionStorage.getItem("token")
      );
      myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
      const formdata = new FormData();
      formdata.append("tehsil", selectedTehsil);
      formdata.append("patwari", selectedPatwar);
      formdata.append("mohallal", selectedMohalla);

      const requestOptions = {
        method: "POST",
        body: formdata,
        headers: myHeaders,
        redirect: "follow",
      };
      if (tehsils != null && patwar != null && mohalla != null) {
        const response = await fetch(
          "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails",
          requestOptions
        );
        const result = await response.json(); // Assuming the response is JSON

        setFamilDetails(result);

        setVotername(result.electrolname);
      } else {
        alert(formdata);
      }
    } catch (error) {
      console.error(error);
      // Handle synchronous errors here if needed
    }
  };
  //   useEffect(() => {
  //     console.log(selectedDiv)
  //     const fetchData = async () => {valuevoterName

  //     try {
  //         const formdata = new FormData();
  //         formdata.append("tehsil", selectedTehsil);
  //         formdata.append("patwari", selectedPatwar);
  //         formdata.append("mohallal", selectedMohalla);

  //         const requestOptions = {
  //             method: "POST",
  //             body: formdata,
  //             redirect: "follow"
  //         };
  //         if(tehsils!=null && patwar!=null && mohalla!=null)
  //         {

  //         const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails", requestOptions);
  //         const result = await response.json(); // Assuming the response is JSON

  //         setFamilDetails(result);
  //         }
  //         else
  //         {
  //             alert(formdata);
  //         }
  //     } catch (error) {
  //         console.error(error);
  //         // Handle synchronous errors here if needed
  //     }
  // };

  // fetchData();

  //   },[selectedPatwar],[selectedMohalla],[selectedTehsil]);

  //   const handlemohallaChange = async (event) => {
  //     setSelectedMohalla(event.target.value);

  //     try {
  //         const formdata = new FormData();
  //         formdata.append("tehsil", selectedTehsil);
  //         formdata.append("patwari", selectedPatwar);
  //         formdata.append("mohallal", selectedMohalla);

  //         const requestOptions = {
  //             method: "POST",
  //             body: formdata,
  //             redirect: "follow"
  //         };
  //         if(tehsils!=null && patwar!=null && mohalla!=null)
  //         {

  //         const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails", requestOptions);
  //             const result = await response.json(); // Assuming the response is JSON

  //             setFamilDetails(result);
  //             }
  //             else
  //             {
  //                 alert(formdata);
  //             }
  //         } catch (error) {valuevoterName
  //             console.error(error);
  //             // Handle synchronous errors here if needed
  //         }
  //     };

  // //       useEffect(() => {

  // //         const fetchData = async () => {

  // //         try {
  // //             const formdata = new FormData();
  // //             formdata.append("tehsil", selectedTehsil);valuevoterName
  // //             formdata.append("patwari", selectedPatwar);
  // //             formdata.append("mohallal", selectedMohalla);

  // //             const requestOptions = {
  // //                 method: "POST",
  // //                 body: formdata,
  // //                 redirect: "follow"
  // //             };

  // // fetch("http://localhost:8085/getfamilyDetails?tehsil=HANDWARA - ہندوارا&patwari=ASHIPORA - آشپورہ&mohallal=AUNTGURU", requestOptions)
  //   .then((response) => response.text())
  //   .then((result) => console.log(result))
  //   .catch((error) => console.error(error));
  //             console.log(result);

  //         } catch (error) {
  //             console.error(error);
  //             // Handle synchronous errors here if needed
  //         }
  //     };

  //     fetchData();

  //       },[selectedPatwar],[selectedTehsil],[selectedMohalla]);

  const handleDropdownChange = async (event) => {
    const selectedValue = event.target.value;
    try {
      // Assuming fetchData is an asynchronous function or API call

      // Update state or perform other actions based on the result

      setSelectedDiv(selectedValue);
      console.log(selectedDiv);
    } catch (error) {
      console.error(error);
    }
    // Update state based on the selected value
  };

  useEffect(() => {
    console.log(selectedDiv);
    const fetchData = async () => {
      try {
        const myHeaders = new Headers();
        myHeaders.append(
          "Authorization",
          "Bearer " + sessionStorage.getItem("token")
        );
        myHeaders.append(
          "Cookie",
          "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E"
        );
        const formdata = new FormData();
        formdata.append("patwari", selectedPatwar);
        formdata.append("tehsil", selectedTehsil);

        const requestOptions = {
          method: "POST",
          body: formdata,
          headers: myHeaders,
          redirect: "follow",
        };
        const response = await fetch(
          "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getMohalla",
          requestOptions
        );
        const result = await response.json();
        setMohalla(result);
      } catch (error) {
        console.error(error);
        // Handle synchronous errors here if needed
      }
    };

    fetchData();
  }, [selectedPatwar]);

  useEffect(() => {
    console.log(selectedDiv);

    const fetchData = async () => {
      try {
        const myHeaders = new Headers();
        myHeaders.append(
          "Authorization",
          "Bearer " + sessionStorage.getItem("token")
        );
        myHeaders.append(
          "Cookie",
          "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E"
        );

        const formData = new FormData();
        formData.append("tehsil", selectedTehsil);

        const requestOptions = {
          method: "POST",
          body: formData,
          headers: myHeaders,
          redirect: "follow",
        };

        const response = await fetch(
          "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getPatwar",
          requestOptions
        );
        const result = await response.json();

        setPatwar(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [selectedTehsil]);

  useEffect(() => {
    console.log(selectedDiv);

    const fetchData = async () => {
      try {
        const myHeaders = new Headers();
        myHeaders.append(
          "Authorization",
          "Bearer " + sessionStorage.getItem("token")
        );
        myHeaders.append(
          "Cookie",
          "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E"
        );

        const formData = new FormData();
        formData.append("year", selectedDiv);

        sessionStorage.setItem("year", selectedDiv);

        const requestOptions = {
          method: "POST",
          body: formData,
          headers: myHeaders,
          redirect: "follow",
        };
        sessionStorage.removeItem("familyId");
        setSelectedVoter("select voter name");
        if (selectedDiv == "1971") {
          const response = await fetch(
            "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/year1971",
            requestOptions
          );
          const result = await response.json();

          setDistrict1971(result);
        }
        //AMAN's Code
        else if (selectedDiv === "2008") {
          const response = await fetch(
            "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/year2008",
            {
              method: "POST",
              body: formData,
              headers: myHeaders,
              redirect: "follow",
            }
          );
          const result = await response.json();
          setDistrict2008(result);
        } else {
          const response = await fetch(
            "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/tehsil",
            requestOptions
          );
          const result = await response.json();

          setTehsils(result);
          setDistrict(result);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [selectedDiv]);

  // const [selectedDiv, setSelectedDiv] = useState('div1');
  const [language, setLanguage] = useState("urdu");
  const navigate = useNavigate();
  // console.log(language);
  const handleNext = async (e) => {
    // e.preventDefault();
    // navigate(selectedDiv)
    //   navigate(pay)

    const famil1951 = selectedfamilyId1951;
    //sessionStorage.getItem("familyId");
    const famil1957 = selectedfamilyId1957;

    const famil1971 = selectedfamilyId1971;
    const famil2008 = selectedfamilyId2008;

    if (famil1951) {
      setSelectedfid(famil1951);
      console.log(famil1951);
    } else if (famil1957) {
      setSelectedfid(famil1957);

      sessionStorage.getItem("familyId1957");
      sessionStorage.setItem("familyId1957", famil1957);

      if (famil1957 && famil1957.startsWith("FAM-1957")) {
        // Your logic for when the familyId starts with "FAM-1957"
        console.log("Family ID starts with FAM-1957");

        const purposeDocument = sessionStorage.getItem("purposedocs");

        if (purposeDocument === undefined || purposeDocument === null) {
          alert("select purpose of Document ");
          return;
        }

        if (!famil1957) {
          alert("select voter name");
          return;
        }

        const checkboxes = document.querySelectorAll(
          'input[type="checkbox"]:checked'
        );

        // Get the values of checked checkboxes
        const checkedValues = Array.from(checkboxes).map(
          (checkbox) => checkbox.value
        );
        //  const family=session.getItem("familyId")

        // Do something with the checked values
        console.log(checkedValues);

        try {
          const myHeaders = new Headers();
          myHeaders.append(
            "Authorization",
            "Bearer " + sessionStorage.getItem("token")
          );
          myHeaders.append(
            "Cookie",
            "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E"
          );
          const formdata = new FormData();

          formdata.append("familyId", famil1957);
          formdata.append(
            "currentUser",
            sessionStorage.getItem("mobileNumber")
          );
          formdata.append("tehsil", sessionStorage.getItem("tehsil1957"));
          formdata.append("patwari", sessionStorage.getItem("patwari1957"));
          formdata.append("mohallal", sessionStorage.getItem("mohalla1957"));

          formdata.append(
            "consistency",
            sessionStorage.getItem("consistency1957")
          );
          formdata.append("district", sessionStorage.getItem("district1957"));

          const requestOptions = {
            method: "POST",
            body: formdata,
            headers: myHeaders,
            redirect: "follow",
          };

          const response = await fetch(
            "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/generateQR1957",
            requestOptions
          );
          const result = await response.json();
          const barcodes = result.qrimage;

          if (result.status == "1") {
            alert(result.msg);
            return;
          }

          console.log(barcodes);

          sessionStorage.setItem("qrcodeimg", barcodes);

          //setSinorParent(result.relationship);
        } catch (error) {}

        navigate("Report_choose_1957");
        return;
      }
    }
    // Your logic for when the familyId does not start with "FAM-1957"
    console.log("Family ID does not start with FAM-1957");

    /////////1971

    if (famil1971) {
      setSelectedfid(famil1971);

      sessionStorage.getItem("familyId1971");
      sessionStorage.setItem("familyId1971", famil1971);

      if (famil1971 && famil1971.startsWith("FAM-1971")) {
        // Your logic for when the familyId starts with "FAM-1957"
        console.log("Family ID starts with FAM-1971");

        const purposeDocument = sessionStorage.getItem("purposedocs");

        if (purposeDocument === undefined || purposeDocument === null) {
          alert("select purpose of Document ");
          return;
        }

        if (!famil1971) {
          alert("select voter name");
          return;
        }

        const checkboxes = document.querySelectorAll(
          'input[type="checkbox"]:checked'
        );

        // Get the values of checked checkboxes
        const checkedValues = Array.from(checkboxes).map(
          (checkbox) => checkbox.value
        );
        //  const family=session.getItem("familyId")

        // Do something with the checked values
        console.log(checkedValues);

        try {
          const myHeaders = new Headers();
          myHeaders.append(
            "Authorization",
            "Bearer " + sessionStorage.getItem("token")
          );
          myHeaders.append(
            "Cookie",
            "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E"
          );
          const formdata = new FormData();

          formdata.append("familyId", famil1971);
          formdata.append(
            "currentUser",
            sessionStorage.getItem("mobileNumber")
          );
          formdata.append("tehsil", sessionStorage.getItem("tehsil1971"));
          formdata.append("patwari", sessionStorage.getItem("patwari1971"));
          formdata.append("mohallal", sessionStorage.getItem("mohalla1971"));

          formdata.append(
            "consistency",
            sessionStorage.getItem("consistency1971")
          );
          formdata.append("district", sessionStorage.getItem("district1971"));

          const requestOptions = {
            method: "POST",
            body: formdata,
            headers: myHeaders,
            redirect: "follow",
          };

          const response = await fetch(
            "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/generateQR1971",
            requestOptions
          );
          const result = await response.json();
          const barcodes = result.qrimage;

          if (result.status == "1") {
            alert(result.msg);
            return;
          }

          console.log(barcodes);

          sessionStorage.setItem("qrcodeimg", barcodes);

          //setSinorParent(result.relationship);
        } catch (error) {}

        navigate("Report_choose_1971");
        return;
      }
    }

    // Your lo

    ///////endd 1971//

    // 2008 Aman's code

    if (famil2008) {
      setSelectedfid(famil2008);

      sessionStorage.getItem("familyId2008");
      sessionStorage.setItem("familyId2008", famil2008);

      if (famil2008 && famil2008.startsWith("FAM-2008")) {
        // Your logic for when the familyId starts with "FAM-1957"
        console.log("Family ID starts with FAM-2008");

        const purposeDocument = sessionStorage.getItem("purposedocs");

        if (purposeDocument === undefined || purposeDocument === null) {
          alert("select purpose of Document ");
          return;
        }

        if (!famil2008) {
          alert("select voter name");
          return;
        }

        const checkboxes = document.querySelectorAll(
          'input[type="checkbox"]:checked'
        );

        // Get the values of checked checkboxes
        const checkedValues = Array.from(checkboxes).map(
          (checkbox) => checkbox.value
        );
        //  const family=session.getItem("familyId")

        // Do something with the checked values
        console.log(checkedValues);

        try {
          const myHeaders = new Headers();
          myHeaders.append(
            "Authorization",
            "Bearer " + sessionStorage.getItem("token")
          );
          myHeaders.append(
            "Cookie",
            "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E"
          );
          const formdata = new FormData();

          formdata.append("familyId", selectedfamilyId2008);
          formdata.append(
            "currentUser",
            sessionStorage.getItem("mobileNumber")
          );
          formdata.append("tehsil", sessionStorage.getItem("tehsil2008"));
          formdata.append("patwari", sessionStorage.getItem("patwari2008"));
          formdata.append("mohallal", sessionStorage.getItem("mohalla2008"));

          formdata.append(
            "consistency",
            sessionStorage.getItem("consistency2008")
          );
          formdata.append("district", sessionStorage.getItem("district2008"));

          const requestOptions = {
            method: "POST",
            body: formdata,
            headers: myHeaders,
            redirect: "follow",
          };

          const response = await fetch(
            "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/generateQR2008",
            requestOptions
          );
          const result = await response.json();
          const barcodes = result.qrimage;

          if (result.status == "1") {
            alert(result.msg);
            return;
          }

          console.log(barcodes);

          sessionStorage.setItem("qrcodeimg", barcodes);

          //setSinorParent(result.relationship);
        } catch (error) {}

        navigate("Report_choose_2008");
        return;
      }
    }
    //end 2008

    const purposeDocument = sessionStorage.getItem("purposedocs");

    if (purposeDocument === undefined || purposeDocument === null) {
      alert("select purpose of Document ");
      return;
    }

    if (!famil1951) {
      alert("select voter name");
      return;
    }

    const checkboxes = document.querySelectorAll(
      'input[type="checkbox"]:checked'
    );

    // Get the values of checked checkboxes
    const checkedValues = Array.from(checkboxes).map(
      (checkbox) => checkbox.value
    );
    //  const family=session.getItem("familyId")

    // Do something with the checked values
    console.log(checkedValues);

    try {
      const myHeaders = new Headers();
      myHeaders.append(
        "Authorization",
        "Bearer " + sessionStorage.getItem("token")
      );
      myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
      const formdata = new FormData();
      formdata.append("familyId", famil1951);
      formdata.append("currentUser", sessionStorage.getItem("mobileNumber"));
      formdata.append("tehsil", sessionStorage.getItem("tehsilvalue"));
      formdata.append("patwari", sessionStorage.getItem("patwarivalue"));
      formdata.append("mohallal", sessionStorage.getItem("mohallalvalue"));

      const requestOptions = {
        method: "POST",
        body: formdata,
        headers: myHeaders,
        redirect: "follow",
      };

      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/generateQR",
        requestOptions
      );
      const result = await response.json();
      const barcodes = result.qrimage;

      if (result.status == "1") {
        alert(result.msg);
        return;
      }

      console.log(barcodes);

      sessionStorage.setItem("qrcodeimg", barcodes);

      //setSinorParent(result.relationship);
    } catch (error) {}

    navigate("Report_choose");

    //  navigate(selectedTehsil)
  };
  // Function to handle dropdown change
  //   const handleDropdownChange = (event) => {
  //     setSelectedDiv(event.target.value);
  //   };

  const [value, setvalue] = useState([]);

  const onChange = (event) => {
    setvalue(event.target.value);
  };

 const handleassembly1971 = async (event) => {
  setselectedistricts1971(event);
  setSelectedVoter1971("select voter");
  setSelectedTehsil1971("");
  setSelectedPatwar1971("");

  console.log(selectedDistricts1971);

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("ditrict", event);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/district1971",
      requestOptions
    );
    const result = await response.json();
    setconsituency1971(result);
    console.log(consituency1971);
  } catch (error) {
    console.error("Error in assembly 1971:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handletehsil1971 = async (event) => {
  setselectedconsituency1971(event);
  console.log(selectedconsituency1971);

  setSelectedVoter1971("select voter");
  setSelectedPatwar1971("");
  setSelectedMohalla1971("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("consituency", event);
    formdata.append("ditrict", selectedDistricts1971);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/constituency1971",
      requestOptions
    );
    const result = await response.json();
    setTehsils1971(result);
    console.log(tehsils1971);
  } catch (error) {
    console.error("Error in tehsil 1971:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlepatwari1971 = async (event) => {
  setSelectedTehsil1971(event);
  console.log(selectedTehsil1971);

  setSelectedVoter1971("select voter");
  setSelectedPatwar1971("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("district", selectedDistricts1971);
    formdata.append("consistency", selectedconsituency1971);
    formdata.append("tehsil", event);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/tehsil1971",
      requestOptions
    );
    const result = await response.json();
    setPatwar1971(result);
    console.log(patwar1971);
  } catch (error) {
    console.error("Error in patwari 1971:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlemohalla1971 = async (event) => {
  setSelectedPatwar1971(event);
  console.log(selectedPatwar1971);

  setSelectedVoter1971("select voter");
  setSelectedMohalla1971("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("district", selectedDistricts1971);
    formdata.append("consistency", selectedconsituency1971);
    formdata.append("tehsil", selectedTehsil1971);
    formdata.append("patwari", event);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/patwari1971",
      requestOptions
    );
    const result = await response.json();
    setMohalla1971(result);
    console.log(mohalla1971);
  } catch (error) {
    console.error("Error in mohalla 1971:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const voterDetails971 = async (event) => {
  console.log(event);
  setSelectedMohalla1971(event);
  console.log(selectedTehsil1971);

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("patwari", selectedPatwar1971);
    formdata.append("tehsil", selectedTehsil1971);
    formdata.append("consistency", selectedconsituency1971);
    formdata.append("district", selectedDistricts1971);
    formdata.append("mohalla", event);

    sessionStorage.setItem("patwari1971", selectedPatwar1971);
    sessionStorage.setItem("tehsil1971", selectedTehsil1971);
    sessionStorage.setItem("consistency1971", selectedconsituency1971);
    sessionStorage.setItem("district1971", selectedDistricts1971);
    sessionStorage.setItem("mohalla1971", event);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };

    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/familyDetails1971",
      requestOptions
    );
    const result = await response.json();
    setFamilDetails1971(result);
    setvoterDetails1971(result);
    setSelectedfamilyId1971(null);
  } catch (error) {
    console.error("Error in voter details 1971:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlevoternameChange1971 = (selectedOption) => {
  setSelectedVoter1971(selectedOption.label);
  setSelectedfamilyId1971(selectedOption.value);
  sessionStorage.setItem("familyId1971", selectedOption.value);
  console.log(selectedVoter1971);
  console.log(selectedOption.value);

  console.log(selectedOption.label);
  sessionStorage.setItem("valuevoterName1971", selectedOption.label);

  // Call the API function with loader
  try {
    showLoader(); // Show loader before API call
    secondvotername1971();
  } catch (error) {
    console.error("Error in voter name change 1971:", error);
  } finally {
    hideLoader(); // Hide loader when done
  }
};

const secondvotername1971 = async () => {
  try {
    // Don't call showLoader here since it's already called in handlevoternameChange1971
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("familyId", sessionStorage.getItem("familyId1971"));
    formdata.append(
      "voterName",
      sessionStorage.getItem("valuevoterName1971")
    );

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/getfamilyDetailsById1971",
      requestOptions
    );
    const result = await response.json();
    setFamilDetails1971(result);
    console.log(familDetails1971);
    setSelectedfamilyId1971(result[0].familyID);
    sessionStorage.setItem("familyId1971", result[0].familyID);
  } catch (error) {
    console.error("Error in second voter name 1971:", error);
    throw error; // Re-throw to be caught by handlevoternameChange1971
  }
};

const handleparentname1971 = async (event) => {
  const selectedValues = event;
  const [id, relationship] = selectedValues.split(",");
  const famid = id;
  const rel = relationship;
  setselectedSinorParent1971(rel);
  console.log(rel);

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");

    const formdata = new FormData();
    formdata.append("familyId", famid);
    formdata.append("relationship", rel);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    if (requestOptions != null) {
      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/findByparent1971",
        requestOptions
      );
      const result = await response.json();
      setFamilDetails1971(result);
    } else {
      alert(formdata);
    }
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlehouseno1971 = async (event) => {
  const value = event;
  setSelectedhouseno1971(value);
  
  // If this function should make an API call, add the loader here:
  // try {
  //   showLoader();
  //   // Your API call logic here
  // } catch (error) {
  //   console.error("Error in house number 1971:", error);
  // } finally {
  //   hideLoader();
  // }
};


  //            2008 AMAN's CODE

 const handleassembly2008 = async (event) => {
  const selected = event;

  setselectedistricts2008(event);
  setselectedistricts2008(event);
  setselectedconsituency2008("");
  setSelectedVoter2008("select voter");
  setSelectedTehsil2008("");
  setSelectedPatwar2008("");

  console.log(selectedDistricts2008);

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );

    const formdata = new FormData();
    formdata.append("district", selected);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };

    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/district2008",
      requestOptions
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();
    setconsituency2008(result);
    console.log("Fetched constituencies:", result);
  } catch (error) {
    console.error("Error fetching constituency 2008:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handletehsil2008 = async (event) => {
  setselectedconsituency2008(event);
  console.log(selectedconsituency2008);

  setSelectedVoter2008("select voter");
  setSelectedPatwar2008("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("consituency", event);
    formdata.append("ditrict", selectedDistricts2008);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/constituency2008",
      requestOptions
    );
    const result = await response.json();
    setTehsils2008(result);
    console.log(tehsils2008);
  } catch (error) {
    console.error("Error in tehsil 2008:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlepatwari2008 = async (event) => {
  setSelectedTehsil2008(event);
  console.log(selectedTehsil2008);

  setSelectedVoter2008("select voter");
  setSelectedPatwar2008("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("district", selectedDistricts2008);
    formdata.append("consistency", selectedconsituency2008);
    formdata.append("tehsil", event);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/tehsil2008",
      requestOptions
    );
    const result = await response.json();
    setPatwar2008(result);
    console.log(patwar2008);
  } catch (error) {
    console.error("Error in patwari 2008:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlemohalla2008 = async (event) => {
  setSelectedPatwar2008(event);
  console.log(selectedPatwar2008);

  setSelectedVoter2008("select voter");
  setSelectedMohalla2008("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("district", selectedDistricts2008);
    formdata.append("consistency", selectedconsituency2008);
    formdata.append("tehsil", selectedTehsil2008);
    formdata.append("patwari", event);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/patwari2008",
      requestOptions
    );
    const result = await response.json();
    setMohalla2008(result);
    console.log(mohalla2008);
  } catch (error) {
    console.error("Error in mohalla 2008:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handlevoter2008 = async (event) => {
  setSelectedhouseno2008(event);
  console.log(selectedhouseno2008);
  setSelectedVoter2008("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("district", selectedDistricts2008);
    formdata.append("consistency", selectedconsituency2008);
    formdata.append("tehsil", selectedTehsil2008);
    formdata.append("patwari", selectedPatwar2008);
    formdata.append("mohalla", selectedMohalla2008);
    formdata.append("houseno", event);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/voter2008",
      requestOptions
    );
    const result = await response.json();
    setvoter2008(result);
    setFamilDetails2008(result);
    setparent2008(result);
    console.log(voter2008);
  } catch (error) {
    console.error("Error in voter 2008:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const voterDetail2008 = async (event) => {
  setSelectedMohalla2008(event);
  console.log("Selected Mohalla:", event);
  console.log("Current Tehsil:", selectedTehsil2008);
  setSelectedhouseno2008("");

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");

    const formdata = new FormData();
    formdata.append("district", selectedDistricts2008);
    formdata.append("consistency", selectedconsituency2008);
    formdata.append("tehsil", selectedTehsil2008);
    formdata.append("patwari", selectedPatwar2008);
    formdata.append("mohalla", event);

    sessionStorage.setItem("patwari2008", selectedPatwar2008);
    sessionStorage.setItem("tehsil2008", selectedTehsil2008);
    sessionStorage.setItem("consistency2008", selectedconsituency2008);
    sessionStorage.setItem("district2008", selectedDistricts2008);
    sessionStorage.setItem("mohalla2008", event);

    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };

    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/familyDetails2008",
      requestOptions
    );
    const result = await response.json();
    sethouseno2008(result);
    setFamilDetails2008(result);
    sessionStorage.setItem("family2008", JSON.stringify(result));
  } catch (error) {
    console.error("Error fetching family details:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const handleparent2008 = async (selectedOption) => {
  setSelectedVoter2008(selectedOption);

  try {
    showLoader(); // Show loader before API call
    
    const myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      "Bearer " + sessionStorage.getItem("token")
    );
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
    const formdata = new FormData();
    formdata.append("district", selectedDistricts2008);
    formdata.append("consistency", selectedconsituency2008);
    formdata.append("tehsil", selectedTehsil2008);
    formdata.append("patwari", selectedPatwar2008);
    formdata.append("mohalla", selectedMohalla2008);
    formdata.append("houseno", selectedhouseno2008);
    formdata.append("voter", selectedOption.label);
    
    const requestOptions = {
      method: "POST",
      body: formdata,
      headers: myHeaders,
      redirect: "follow",
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/parent2008",
      requestOptions
    );
    const result = await response.json();
    setparent2008(result);
    setFamilDetails2008(result);
    setSelectedfamilyId2008(selectedOption.value);
    sessionStorage.setItem("familyId2008", selectedOption.value);
    console.log(parent2008);
  } catch (error) {
    console.error("Error in parent 2008:", error);
  } finally {
    hideLoader(); // Hide loader when API call completes
  }
};

const parentvalue2008 = (selectedOption) => {
  setselectedSinorParent(selectedOption);
  // This function doesn't make an API call, so no loader needed
};


  const [options2008, setOptions2008] = useState([]);
  useEffect(() => {
    const options2008 = voter2008.map((detail) => ({
      value: detail.familyID,
      label: detail.electrolname,
    }));
    setOptions2008(options2008);
  }, [voter2008]);

  const [parentoptions2008, parentsetOptions2008] = useState([]);
  useEffect(() => {
    const parentoptions2008 = parent2008.map((detail) => ({
      value: detail.relationship,
      label: detail.relationship,
    }));
    parentsetOptions2008(parentoptions2008);
  }, [parent2008]);

  return (
    <div className="pt-4 sm:ml-64 h-screen">
      <div className="p-4 relative border-2 border-gray-200 rounded-lg">
        <div className="absolute right-0 top-0 rounded bg-gray-50 "></div>

        <div className="pb-4 rounded bg-gray-50 ">
          <p className="text-center font-medium">
            मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर
          </p>
          <p className="text-2xl text-black">Chief Electoral Officer J&K</p>
          <p className="text-lg reporttemplate_1951 mt-3">
            چیف الیکٹورل آفیسر، جموں و کشمیر
          </p>
        </div>
        <div className="text-left py-2 my-2 flex flex-col md:flex-row gap-3 md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
          <p className="text-base md:text-xl text-white">
            Name- <span> {full_name || "N/A"}</span>{" "}
          </p>
          <p className="text-base md:text-xl text-white">
            Registration ID- <span>{email || "N/A"}</span>{" "}
          </p>
        </div>
        <div className="sm:w-full flex flex-col justify-center bg-form-blue rounded-lg md:rounded-none">
          <div className="w-full max-w-lg mx-auto mb-2">
            <div className="flex justify-center px-3 text-left gap-3">
              <p className="text-xl font-bold text-gray-600 w-1/2 flex items-center text-nowrap">
                Select Year
              </p>
              {/* <div>
                                <Dropdown onChange={handleDropdownChange} />
                                    <NextComponent selectedValue={selectedValue} />
                                </div> */}

              <select
                value={selectedDiv}
                onChange={handleDropdownChange}
                className="form-select px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none"
                aria-label="Default select example"
              >
                <option selected>-Select Year-</option>
                <option value="1951">1951</option>
                <option value="1957">1957</option>
                <option value="1971">1971</option>
                <option value="2008">2008</option>
              </select>
            </div>
          </div>
          {/* year 1951  */}
          <div
            style={{ display: selectedDiv === "1951" ? "grid" : "none" }}
            className="md:grid-cols-2 grid pb-10 lg:px-28 "
          >
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  <span className="text-red-600">*</span>

                  <span>
                    Tehsil /<span className="reporttemplate_1951">تحصیل</span>
                  </span>
                </p>
                <select
                  value={selectedTehsil}
                  onChange={handletehsil}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Tehsil
                  </option>
                  {tehsils.map((tehsil, index) => (
                    <option key={index} value={tehsil.tehsil}>
                      {tehsil.tehsil}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  <span className="text-red-600">*</span>

                  <span>
                    Halqa Patwar /
                    <span className="reporttemplate_1951"> حلقہ پٹوار</span>
                  </span>
                </p>
                <select
                  id="selectedpatwar"
                  value={selectedPatwar}
                  onChange={handlePatwarChange}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select patwari
                  </option>
                  {patwar.map((patwar, index) => (
                    <option key={index} value={patwar.patwari}>
                      {patwar.patwari}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  <span className="text-red-600">*</span>

                  <span>
                    Mohalla/Mozza /
                    <span className="reporttemplate_1951">موضع /محلہ</span>
                  </span>
                </p>

                <select
                  id="selectedMohalla"
                  value={selectedMohalla}
                  onChange={(event) => handlemohallaChange(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Mohalla
                  </option>
                  {mohalla.map((mohalla, index) => (
                    <option key={index} value={mohalla.wardmoholla}>
                      {mohalla.wardmoholla}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  <span className="text-red-600">*</span>

                  <span>
                    Voter Name /
                    <span className="reporttemplate_1951">ووٹر کا نام</span>
                  </span>
                </p>
                <div className="dropdown-container">
                  <Select
                    value={selectedVoter}
                    onChange={handlevoternameChange}
                    options={options}
                    isSearchable={true}
                    placeholder={selectedVoter}
                  />
                </div>

                {/* 

                                <select id="selectedvoter" value={selectedvoter}
                                    onChange={(event) => handlevoternameChange(event.target.value)}
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5">
                                    <option value="" disabled>
                                        Select voter name
                                    </option>
                                    {familDetails.map((familDetails, index) => (
                                        <option key={index} value={familDetails.familyID}>
                                            {familDetails.electrolname}
                                        </option>
                                    ))}
                                </select> */}
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">ووٹر کا نام</span>
                  ) : (
                    <span>
                      House No. /
                      <span className="reporttemplate_1951"> نمبر خانہ</span>
                    </span>
                  )}
                </p>
                <select
                  id="selectedhouseno"
                  value={selectedhouseno}
                  onChange={(event) => handlehouseno(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select house number
                  </option>
                  {[
                    ...new Set(
                      familDetails.map((familDetail) => familDetail.houseno)
                    ),
                  ].map((houseno, index) => (
                    <option key={index} value={houseno}>
                      {houseno}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>Purpose of this Document</span>
                  )}
                </p>

                <select
                  value={selectedpurpose}
                  onChange={(event) => handlepurposechange(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select purpose name
                  </option>
                  <option>Domicile Certificate</option>
                  <option>Property Registration</option>
                  <option>Caste certificate </option>
                  <option>Date of Birth Certificate</option>
                  <option>Compensation for Refuge(NPR)</option>
                  <option>Other/Personal</option>
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>
                      Father/Husband/Mother Name/<br></br>{" "}
                      <span className="reporttemplate_1951">
                        باپ/خاوند/ماں کا نام
                      </span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedSinorParent"
                  value={selectedSinorParent}
                  onChange={(event) => handleparentname(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select voter name
                  </option>
                  {familDetails.map((familDetails, index) => (
                    <option
                      key={index}
                      value={`${familDetails.familyID},${familDetails.relationship}`}
                    >
                      {familDetails.relationship}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          {/* <!-- table section start  --> */}
          <div
            style={{ display: selectedDiv === "1951" ? "grid" : "none" }}
            className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4"
          >
            <div>
              <p className="text-xl text-black mb-2">
                Year-<span>1951</span>{" "}
              </p>
            </div>
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                <tr className="bg-gray-200 text-center">
                  <th scope="col" className="px-3 py-3 ">
                    Voter Sr.No
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Moholla/Section
                  </th>
                  <th scope="col" className="px-6 py-3">
                    House No.
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Voter Name
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Father/Husband Name
                  </th>
                  <th scope="col" className="px-4 py-3 ">
                    Age
                  </th>
                  <th scope="col" className="px-4 py-3 ">
                    Religion
                  </th>

                  {/* <th scope="col" className="px-6 py-3">
                    Select
                </th> */}
                </tr>
              </thead>
              <tbody>
                {/*Aman's code for sorting*/}
                {Array.isArray(familDetails) &&
                  [...familDetails]
                    .sort((a, b) => {
                      const srA = parseInt(a.srno || a.srNo || 0, 10);
                      const srB = parseInt(b.srno || b.srNo || 0, 10);
                      return srA - srB;
                    })
                    .map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-200 dark:border-gray-700 text-center"
                      >
                        <th
                          scope="row"
                          className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50"
                        >
                          {item.srno || index + 1}
                        </th>
                        <td className="px-4 py-4 text-gray-700">
                          {item.wardmoholla || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.houseno || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.electrolname || "N/A"}
                        </td>
                        <td className="px-4 py-4 text-gray-700">
                          {item.relationship || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {item.age || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.religion || "N/A"}
                        </td>
                        <td className="bg-gray-50 text-gray-700">
                          {/* <div className="">
                                    <label className="text-white">
                                        <input
                                            className="dark:border-white-400/20 dark:scale-50 transition-all duration-500 ease-in-out dark:hover:scale-75 dark:checked:scale-75 w-10 h-10"
                                            type="checkbox"
                                            checked="false"
                                            value={item.electrolname} 
                                        />
                                    </label>
                                </div> */}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: selectedDiv === "1957" ? "grid" : "none" }}>
            {/* <p className="text-xl text-black my-10"></p> */}
          </div>
          <div style={{ display: selectedDiv === "1971" ? "grid" : "none" }}>
            {/* <p className="text-xl text-black my-10"></p> */}
          </div>
          <div style={{ display: selectedDiv === "2008" ? "grid" : "none" }}>
            {/* <p className="text-xl text-black my-10"></p> */}
          </div>



          {/* year 1957  */}
          <div
            style={{ display: selectedDiv === "1957" ? "grid" : "none" }}
            className="md:grid-cols-2 grid pb-10 lg:px-28 "
          >
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">ضلع</span>
                  ) : (
                    <span>
                      {" "}
                      District /<span className="reporttemplate_1951">ضلع</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedDistricts1957"
                  value={selectedDistricts1957}
                  onChange={(event) => handleditrict(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select District
                  </option>
                  {tehsils.map((tehsils, index) => (
                    <option key={index} value={tehsils.district}>
                      {tehsils.district}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">کانسٹی ٹیونسی</span>
                  ) : (
                    <span>
                      Constituency /{" "}
                      <span className="reporttemplate_1951">کانسٹی ٹیونسی</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedconsituency1957"
                  value={selectedconsituency1957}
                  onChange={(event) =>
                    handleconsitituency1957(event.target.value)
                  }
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select consituency
                  </option>
                  {consituency.map((consituency, index) => (
                    <option key={index} value={consituency.consituency}>
                      {consituency.consituency}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">تحصیل</span>
                  ) : (
                    <span>
                      {" "}
                      Tehsil /<span className="reporttemplate_1951">تحصیل</span>
                    </span>
                  )}
                </p>
                <select
                  value={selectedTehsil1957}
                  onChange={(event) => handletehsil1957(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Tehsil
                  </option>
                  {tehsils1957.map((tehsils1957, index) => (
                    <option key={index} value={tehsils1957.tehsil}>
                      {tehsils1957.tehsil}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">حلقہ پٹوار</span>
                  ) : (
                    <span>
                      Halqa Patwar /
                      <span className="reporttemplate_1951">حلقہ پٹوار</span>
                    </span>
                  )}
                </p>
                <select
                  value={selectedPatwar1957}
                  onChange={(event) => handpatwar1957(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select patwar
                  </option>
                  {patwar1957.map((patwar1957, index) => (
                    <option key={index} value={patwar1957.patwari}>
                      {patwar1957.patwari}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">موضع /محلہ</span>
                  ) : (
                    <span>
                      Mohalla/Mozza /
                      <span className="reporttemplate_1951">موضع /محلہ</span>
                    </span>
                  )}
                </p>
                <select
                  value={selectedMohalla1957}
                  onChange={(event) => handmohalla1957(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select mohalla
                  </option>
                  {mohalla1957.map((mohalla1957, index) => (
                    <option key={index} value={mohalla1957.wardmoholla}>
                      {mohalla1957.wardmoholla}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951"> ووٹر کا نام</span>
                  ) : (
                    <span>
                      Voter Name /{" "}
                      <span className="reporttemplate_1951"> ووٹر کا نام</span>
                    </span>
                  )}
                </p>
                <div className="dropdown-container">
                  <Select
                    value={selectedVoter1957}
                    onChange={handlevoternameChange1957}
                    options={options1957} // Ensure options is passed correctly
                    isSearchable={true}
                    placeholder={
                      selectedVoter1957 ? selectedVoter1957 : "Select Voter"
                    }
                  />
                </div>
              </div>{" "}
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951"> نمبر خانہ</span>
                  ) : (
                    <span>
                      House No. /
                      <span className="reporttemplate_1951"> نمبر خانہ</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedhouseno1957"
                  value={selectedhouseno1957}
                  onChange={(event) => handlehouseno1957(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select house number
                  </option>
                  {[
                    ...new Set(
                      familDetails1957.map(
                        (familDetail1957) => familDetail1957.houseno
                      )
                    ),
                  ].map((houseno, index) => (
                    <option key={index} value={houseno}>
                      {houseno}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      {" "}
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>
                      Father/Husband/Mother Name /<br></br>
                      <span className="reporttemplate_1951">
                        {" "}
                        باپ/خاوند/ماں کا نام
                      </span>
                    </span>
                  )}
                </p>
                {
                  <select
                    id="selectedSinorParent1957"
                    value={selectedSinorParent1957}
                    onChange={(event) => handleparentname(event.target.value)}
                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                  >
                    <option value="" disabled>
                      Select parent name
                    </option>
                    {familDetails1957.map((familDetails1957, index) => (
                      <option
                        key={index}
                        value={`${familDetails1957.familyID},${familDetails1957.relationship}`}
                      >
                        {familDetails1957.relationship}
                      </option>
                    ))}
                  </select>
                }
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>Purpose of this Document</span>
                  )}
                </p>

                <select
                  value={selectedpurpose}
                  onChange={(event) => handlepurposechange(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select purpose name
                  </option>
                  <option>Domicile Certificate</option>
                  <option>Property Registration</option>
                  <option>Caste certificate </option>
                  <option>Date of Birth Certificate</option>
                  <option>Compensation for Refuge(NPR)</option>
                  <option>Other/Personal</option>
                </select>
              </div>
            </div>
          </div>
          {/* <!-- table section start  --> */}
          <div
            style={{ display: selectedDiv === "1957" ? "grid" : "none" }}
            className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4"
          >
            <div>
              <p className="text-xl text-black mb-2">
                Year-<span>1957</span>{" "}
              </p>
            </div>
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                <tr className="bg-gray-200 text-center">
                  <th scope="col" className="px-3 py-3 ">
                    Voter Sr.No
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Moholla/Section
                  </th>
                  <th scope="col" className="px-6 py-3">
                    House No.
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Voter Name
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Father/Husband Name
                  </th>
                  <th scope="col" className="px-4 py-3 ">
                    Age
                  </th>
                  <th scope="col" className="px-4 py-3 ">
                    Religion
                  </th>

                  {/* <th scope="col" className="px-6 py-3">
                    Select
                </th> */}
                </tr>
              </thead>
              <tbody>
                {Array.isArray(familDetails1957) &&
                  [...familDetails1957]
                    .sort((a, b) => {
                      const srA = parseInt(a.srno || a.srNo || 0, 10);
                      const srB = parseInt(b.srno || b.srNo || 0, 10);
                      return srA - srB;
                    })
                    .map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-200 dark:border-gray-700 text-center"
                      >
                        <th
                          scope="row"
                          className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50"
                        >
                          {item.srno || index + 1}
                        </th>
                        <td className="px-4 py-4 text-gray-700">
                          {item.wardmoholla || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.houseno || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.electrolname || "N/A"}
                        </td>
                        <td className="px-4 py-4 text-gray-700">
                          {item.relationship || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {item.age || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.religion || "N/A"}
                        </td>
                        <td className="bg-gray-50 text-gray-700">
                          {/* <div className="">
                                    <label className="text-white">
                                        <input
                                            className="dark:border-white-400/20 dark:scale-50 transition-all duration-500 ease-in-out dark:hover:scale-75 dark:checked:scale-75 w-10 h-10"
                                            type="checkbox"
                                            checked="false"
                                            value={item.electrolname} 
                                        />
                                    </label>
                                </div> */}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {/* year 1971  */}
          <div
            style={{ display: selectedDiv === "1971" ? "grid" : "none" }}
            className="md:grid-cols-2 grid pb-10 lg:px-28 "
          >
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">ضلع</span>
                  ) : (
                    <span>
                      {" "}
                      District /<span className="reporttemplate_1951">ضلع</span>
                    </span>
                  )}
                </p>
                <select
                  id="selectedDistricts1971"
                  value={selectedDistricts1971}
                  onChange={(event) => handleassembly1971(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select District
                  </option>
                  {district1971.map((district1971, index) => (
                    <option key={index} value={district1971.district}>
                      {district1971.district}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">حلقہ انتخاب</span>
                  ) : (
                    <span>
                      Assembly Constituency /
                      <span className="reporttemplate_1951">حلقہ انتخاب</span>
                    </span>
                  )}
                </p>
                <select
                  id="selectedconsituency1971"
                  value={selectedconsituency1971}
                  onChange={(event) => handletehsil1971(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Assembly
                  </option>
                  {consituency1971.map((consituency1971, index) => (
                    <option key={index} value={consituency1971.consituency}>
                      {consituency1971.consituency}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">تحصیل</span>
                  ) : (
                    <span>
                      {" "}
                      Tehsil /<span className="reporttemplate_1951">تحصیل</span>
                    </span>
                  )}
                </p>
                <select
                  id="selectedTehsil1971"
                  value={selectedTehsil1971}
                  onChange={(event) => handlepatwari1971(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select tehsil
                  </option>
                  {tehsils1971.map((item, index) => (
                    <option key={index} value={item.tehsil}>
                      {item.tehsil}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">پٹوار حلقہ</span>
                  ) : (
                    <span>
                      Halqa Patwar /
                      <span className="reporttemplate_1951">پٹوار حلقہ</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedPatwar1971"
                  value={selectedPatwar1971}
                  onChange={(event) => handlemohalla1971(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Patwar
                  </option>
                  {patwar1971.map((item, index) => (
                    <option key={index} value={item.patwari}>
                      {item.patwari}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      موضع / وارڈ نمبر
                    </span>
                  ) : (
                    <span>
                      Mohalla/Ward No /
                      <span className="reporttemplate_1951">
                        موضع / وارڈ نمبر
                      </span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedMohalla1971"
                  value={selectedMohalla1971}
                  onChange={(event) => voterDetails971(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Mohalla
                  </option>
                  {mohalla1971.map((item, index) => (
                    <option key={index} value={item.wardmoholla}>
                      {item.wardmoholla}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">ووٹر کا نام</span>
                  ) : (
                    <span>
                      Voter Name /
                      <span className="reporttemplate_1951">ووٹر کا نام</span>
                    </span>
                  )}
                </p>
                <div className="dropdown-container">
                  <Select
                    value={selectedVoter1971}
                    onChange={handlevoternameChange1971}
                    options={options1971}
                    isSearchable={true}
                    placeholder={selectedVoter1971}
                  />
                </div>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951"> نمبر خانہ</span>
                  ) : (
                    <span>
                      House No. /
                      <span className="reporttemplate_1951"> نمبر خانہ</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedhouseno1971"
                  value={selectedhouseno1971}
                  onChange={(event) => handlehouseno1971(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select house number
                  </option>
                  {[
                    ...new Set(
                      familDetails1971.map(
                        (familDetail1971) => familDetail1971.houseno
                      )
                    ),
                  ].map((houseno, index) => (
                    <option key={index} value={houseno}>
                      {houseno}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      {" "}
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>
                      Father/Husband/Mother Name /<br></br>{" "}
                      <span className="reporttemplate_1951">
                        {" "}
                        باپ/خاوند/ماں کا نام
                      </span>
                    </span>
                  )}
                </p>
                {
                  <select
                    id="selectedSinorParent1971"
                    value={selectedSinorParent1971}
                    onChange={(event) =>
                      handleparentname1971(event.target.value)
                    }
                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                  >
                    <option value="" disabled>
                      Select parent name
                    </option>
                    {familDetails1971.map((familDetails1971, index) => (
                      <option
                        key={index}
                        value={`${familDetails1971.familyID},${familDetails1971.relationship}`}
                      >
                        {familDetails1971.relationship}
                      </option>
                    ))}
                  </select>
                }{" "}
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>Purpose of this Document</span>
                  )}
                </p>

                <select
                  value={selectedpurpose}
                  onChange={(event) => handlepurposechange(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select purpose name
                  </option>
                  <option>Domicile Certificate</option>
                  <option>Property Registration</option>
                  <option>Caste certificate </option>
                  <option>Date of Birth Certificate</option>
                  <option>Compensation for Refuge(NPR)</option>
                  <option>Other/Personal</option>
                </select>
              </div>
            </div>
          </div>
        {/* <!-- table section start  --> */}
          <div
            style={{ display: selectedDiv === "1971" ? "grid" : "none" }}
            className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4"
          >
            <div>
              <p className="text-xl text-black mb-2">
                Year-<span>1971</span>{" "}
              </p>
            </div>
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                <tr className="bg-gray-200 text-center">
                  <th scope="col" className="px-3 py-3">
                    Voter Sr.No
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Moholla/Section
                  </th>
                  <th scope="col" className="px-6 py-3">
                    House No.
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Voter Name
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Father/Husband Name
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Age
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Religion
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Aman's code for sorting */}
                {Array.isArray(familDetails1971) &&
                  [...familDetails1971]
                    .sort((a, b) => {
                      const srA = parseInt(a.srno || a.srNo || 0, 10);
                      const srB = parseInt(b.srno || b.srNo || 0, 10);
                      return srA - srB;
                    })
                    .map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-200 dark:border-gray-700 text-center"
                      >
                        <th
                          scope="row"
                          className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50"
                        >
                          {item.srno || index + 1}
                        </th>
                        <td className="px-4 py-4 text-gray-700">
                          {item.wardmoholla || item.wardMoholla}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.houseno || item.houseNo}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.electrolname || item.electrolName}
                        </td>
                        <td className="px-4 py-4 text-gray-700">
                          {item.relationship || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {item.age || "N/A"}
                        </td>
                        <td className="px-6 py-4 bg-gray-50 text-gray-700">
                          {item.religion || "N/A"}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {/* year 2008 Aman's code */}
          <div
            style={{ display: selectedDiv === "2008" ? "grid" : "none" }}
            className="md:grid-cols-2 grid pb-10 lg:px-28 "
          >
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">ضلع</span>
                  ) : (
                    <span>
                      {" "}
                      District /<span className="reporttemplate_1951">ضلع</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedDistricts2008"
                  value={selectedDistricts2008}
                  onChange={(event) => handleassembly2008(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select District
                  </option>
                  {district2008.map((district2008, index) => (
                    <option key={index} value={district2008.district}>
                      {district2008.district}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">حلقہ انتخاب</span>
                  ) : (
                    <span>
                      Assembly Constituency /
                      <span className="reporttemplate_1951">حلقہ انتخاب</span>
                    </span>
                  )}
                </p>
                <select
                  id="selectedconsituency2008"
                  value={selectedconsituency2008}
                  onChange={(event) => handletehsil2008(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Assembly
                  </option>
                  {consituency2008.map((consituency2008, index) => (
                    <option key={index} value={consituency2008.consituency}>
                      {consituency2008.consituency}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">تحصیل</span>
                  ) : (
                    <span>
                      Tehsil /<span className="reporttemplate_1951">تحصیل</span>
                    </span>
                  )}
                </p>
                <select
                  id="selectedTehsil2008"
                  value={selectedTehsil2008}
                  onChange={(event) => handlepatwari2008(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select tehsil
                  </option>
                  {tehsils2008.map((item, index) => (
                    <option key={index} value={item.tehsil}>
                      {item.tehsil}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">پٹوار حلقہ</span>
                  ) : (
                    <span>
                      Halqa Patwar /
                      <span className="reporttemplate_1951">پٹوار حلقہ</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedPatwar2008"
                  value={selectedPatwar2008}
                  onChange={(event) => handlemohalla2008(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Patwar
                  </option>
                  {patwar2008.map((item, index) => (
                    <option key={index} value={item.patwari}>
                      {item.patwari}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      موضع / وارڈ نمبر
                    </span>
                  ) : (
                    <span>
                      Mohalla/Ward No /
                      <span className="reporttemplate_1951">
                        موضع / وارڈ نمبر
                      </span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedMohalla2008"
                  value={selectedMohalla2008}
                  onChange={(event) => voterDetail2008(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select Mohalla
                  </option>
                  {mohalla2008.map((item, index) => (
                    <option key={index} value={item.wardMohalla}>
                      {item.wardMohalla}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951"> نمبر خانہ</span>
                  ) : (
                    <span>
                      House No. /
                      <span className="reporttemplate_1951"> نمبر خانہ</span>
                    </span>
                  )}
                </p>

                <select
                  id="selectedhouseno2008"
                  value={selectedhouseno2008}
                  onChange={(event) => handlevoter2008(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select house number
                  </option>
                  {houseno2008.map((item, index) => (
                    <option key={index} value={item.houseno}>
                      {item.houseno}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">ووٹر کا نام</span>
                  ) : (
                    <span>
                      Voter Name /
                      <span className="reporttemplate_1951">ووٹر کا نام</span>
                    </span>
                  )}
                </p>
                <div className="dropdown-container">
                  <Select
                    value={selectedVoter2008}
                    onChange={handleparent2008}
                    options={options2008}
                    isSearchable={true}
                    placeholder="Select Voter"
                  />
                </div>
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      {" "}
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>
                      Father/Husband/Mother Name /<br></br>{" "}
                      <span className="reporttemplate_1951">
                        {" "}
                        باپ/خاوند/ماں کا نام
                      </span>
                    </span>
                  )}
                </p>
                <div className="dropdown-container">
                  {
                    <Select
                      value={selectedSinorParent}
                      onChange={parentvalue2008}
                      options={parentoptions2008}
                      isSearchable={true}
                      placeholder="Select parent name"
                    />
                  }
                </div>{" "}
              </div>
            </div>
            <div className="w-full max-w-md mx-auto mb-2">
              <div className="flex flex-col justify-center px-3 text-left">
                <p className="text-xl font-bold text-gray-600">
                  {language === "English" ? (
                    <span className="reporttemplate_1951">
                      باپ/خاوند/ماں کا نام
                    </span>
                  ) : (
                    <span>Purpose of this Document</span>
                  )}
                </p>

                <select
                  value={selectedpurpose}
                  onChange={(event) => handlepurposechange(event.target.value)}
                  className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                >
                  <option value="" disabled>
                    Select purpose name
                  </option>
                  <option>Domicile Certificate</option>
                  <option>Property Registration</option>
                  <option>Caste certificate </option>
                  <option>Date of Birth Certificate</option>
                  <option>Compensation for Refuge(NPR)</option>
                  <option>Other/Personal</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Aman's code for sorting*/}
        <div
          style={{ display: selectedDiv === "2008" ? "grid" : "none" }}
          className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4"
        >
          <div>
            <p className="text-xl text-black mb-2">
              Year-<span>2008</span>{" "}
            </p>
          </div>
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
              <tr className="bg-gray-200 text-center">
                <th scope="col" className="px-3 py-3">
                  Voter Sr.No
                </th>
                <th scope="col" className="px-6 py-3">
                  Moholla/Section
                </th>
                <th scope="col" className="px-6 py-3">
                  House No.
                </th>
                <th scope="col" className="px-6 py-3">
                  Voter Name
                </th>
                <th scope="col" className="px-6 py-3">
                  Father/Husband Name
                </th>
                <th scope="col" className="px-4 py-3">
                  Age
                </th>
                <th scope="col" className="px-4 py-3">
                  Religion
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(familDetails2008) &&
                [...familDetails2008]
                  .sort((a, b) => {
                    const srA = parseInt(a.srno || a.srNo || 0, 10);
                    const srB = parseInt(b.srno || b.srNo || 0, 10);
                    return srA - srB;
                  })
                  .map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-200 dark:border-gray-700 text-center"
                    >
                      <th
                        scope="row"
                        className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50"
                      >
                        {item.srno || index + 1}
                      </th>
                      <td className="px-4 py-4 text-gray-700">
                        {item.wardmoholla || item.wardMoholla}
                      </td>
                      <td className="px-6 py-4 bg-gray-50 text-gray-700">
                        {item.houseno || item.houseNo}
                      </td>
                      <td className="px-6 py-4 bg-gray-50 text-gray-700">
                        {item.electrolname || item.electrolName}
                      </td>
                      <td className="px-4 py-4 text-gray-700">
                        {item.relationship || "N/A"}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {item.age || "N/A"}
                      </td>
                      <td className="px-6 py-4 bg-gray-50 text-gray-700">
                        {item.religion || "N/A"}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4">
        <button
          onClick={
            handleNext
            // ()=> navigate('pay')
          }
          className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50 overflow-hidden h-10 w-48 rounded-md bg-orange-200 p-2 flex justify-center items-center font-extrabold mx-auto"
        >
          <div className="absolute z-10 w-36 h-32 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-orange-300"></div>
          <div className="absolute z-10 w-28 h-24 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-orange-500"></div>
          <div className="absolute z-10 w-16 h-16 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-orange-700"></div>
          <Link className="z-10">Next</Link>
          {/* <Link to='get-voter-id-pay'>Next</Link> */}
          {/* <span>Next</span> */}
        </button>
      </div>

      {/* <footer className="h-6 w-full bg-dark-blue blue sticky top-full">
           <p className="text-center h-full items-center justify-center text-white flex">Copyright 2023. All rights reserved.</p>
       </footer> */}
      {/* <Outlet /> */}
      <Footer />

      {/* <div>

      <select value={selectedDiv} onChange={handleDropdownChange}>
        <option value="div1">Div 1</option>
        <option value="div2">Div 2</option>
        <option value="div3">Div 3</option>
      </select>


      <div style={{ display: selectedDiv === 'div1' ? 'block' : 'none' }}>
        This is div 1
      </div>
      <div style={{ display: selectedDiv === 'div2' ? 'block' : 'none' }}>
        This is div 2
      </div>
      <div style={{ display: selectedDiv === 'div3' ? 'block' : 'none' }}>
        This is div 3
      </div>
    </div> */}
    </div>
  );
}

export default GetVoter;
