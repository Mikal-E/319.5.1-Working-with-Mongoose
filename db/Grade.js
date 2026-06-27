import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema({
    type: {
        type: String,
        // enum means: only these strings are allowed. Mongoose will reject anything else.
        enum: ["exam", "quiz", "homework"],
        required: true,
    },
    score: {
        type: Number,
        required: true,
        min:0,
        max:100,
    },
});

// The main schema for a grades document

const gradeSchema = new mongoose.Schema ({

    learner_id: {
        type: Number,
        required: true,
    },
    class_id: {
        type: Number,
        required: true,
    },
    scores:[scoreSchema] 

});

// Not used >>>> export default mongoose.model("Grade", gradeSchema);

/*  mongoose.model takes two arguments. "Grade"...singular and capitalized is Mongoose convention.
Not sure if storing mongoose.model in a variable was covered during the class lesson, but searching the practices
of this showed: Readability - the variable name Grade makes it clear what's being exported. Debugging - if something
goes wrong, having it as a named variable can make error messages clearer. */

const Grade = mongoose.model("Grade", gradeSchema)

export default Grade;