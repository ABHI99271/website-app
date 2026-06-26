import React, { useState } from "react";
import "./FormValidation.css";

const FormValidation = () => {

  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    confirm: "",
    age: "",
    mobile: "",
    gender: "",
    course: "",
    skills: [],
    address: "",
    terms: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "skills") {
      let updated = [...form.skills];
      if (checked) updated.push(value);
      else updated = updated.filter(s => s !== value);
      setForm({ ...form, skills: updated });
    } 
    else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    }
    else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    let err = {};

    if (!form.fname) err.fname = "Required";
    if (!form.lname) err.lname = "Required";
    if (!form.email) err.email = "Required";
    if (!form.password) err.password = "Required";
    if (!form.confirm) err.confirm = "Required";
    if (!form.age) err.age = "Required";
    if (!form.mobile) err.mobile = "Required";
    if (!form.gender) err.gender = "Select gender";
    if (!form.course) err.course = "Select course";
    if (form.skills.length < 2) err.skills = "Select at least 2 skills";
    if (!form.address) err.address = "Required";
    if (!form.terms) err.terms = "Accept terms";

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Registration Successful ✅");
    }
  };

  return (
    <div className="container">
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <div className="row">
          <label>First Name</label>
          <input name="fname" onChange={handleChange} />
        </div>
        <span>{errors.fname}</span>

        <div className="row">
          <label>Last Name</label>
          <input name="lname" onChange={handleChange} />
        </div>
        <span>{errors.lname}</span>

        <div className="row">
          <label>Email</label>
          <input name="email" onChange={handleChange} />
        </div>
        <span>{errors.email}</span>

        <div className="row">
          <label>Password</label>
          <input type="password" name="password" onChange={handleChange} />
        </div>
        <span>{errors.password}</span>

        <div className="row">
          <label>Confirm Password</label>
          <input type="password" name="confirm" onChange={handleChange} />
        </div>
        <span>{errors.confirm}</span>

        <div className="row">
          <label>Age</label>
          <input name="age" onChange={handleChange} />
        </div>
        <span>{errors.age}</span>

        <div className="row">
          <label>Mobile</label>
          <input name="mobile" onChange={handleChange} />
        </div>
        <span>{errors.mobile}</span>

        <div className="row">
          <label>Gender</label>
          <input type="radio" name="gender" value="Male" onChange={handleChange}/> Male
          <input type="radio" name="gender" value="Female" onChange={handleChange}/> Female
        </div>
        <span>{errors.gender}</span>

        <div className="row">
          <label>Course</label>
          <select name="course" onChange={handleChange}>
            <option value="">Select</option>
            <option>React</option>
            <option>Node</option>
          </select>
        </div>
        <span>{errors.course}</span>

        <div className="row">
          <label>Skills</label>
          <input type="checkbox" name="skills" value="HTML" onChange={handleChange}/> HTML
          <input type="checkbox" name="skills" value="CSS" onChange={handleChange}/> CSS
          <input type="checkbox" name="skills" value="JS" onChange={handleChange}/> JS
        </div>
        <span>{errors.skills}</span>

        <div className="row">
          <label>Address</label>
          <textarea name="address" onChange={handleChange}></textarea>
        </div>
        <span>{errors.address}</span>

        <div className="row">
          <label>
            <input type="checkbox" name="terms" onChange={handleChange}/> Accept Terms
          </label>
        </div>
        <span>{errors.terms}</span>

        <button type="submit">Register</button>

      </form>
    </div>
  );
};

export default FormValidation;