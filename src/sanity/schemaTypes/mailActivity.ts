
import { defineType, defineField } from "sanity";

export const mailActivity = defineType({
  name: "activityDownload",
  title: "Activity Downloads",
  type: "document",

  fields: [
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),

    defineField({
      name: "joinMailingList",
      title: "Joined Mailing List",
      type: "boolean",
      initialValue: false,
    }),
  ],

  preview: {
    select: {
      title: "email",
      subtitle: "joinMailingList",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? "Opted in" : "Not opted in",
      };
    },
  },
});
