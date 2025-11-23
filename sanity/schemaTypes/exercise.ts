import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'exercise',
  title: 'Exercise',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      description: 'The name of the exercise',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      description: 'A brief description of what the exercise is and what it targets',
      type: 'text',
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty',
      description: 'The difficulty level of this exercise',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' },
        ],
        layout: "radio"
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      description: 'An image demonstrating the exercise',
      type: 'image',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          description:
            "Remember to use alt text for people to be able to read what is happening in the image if they are using a screen reader, it's also important for SEO",
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      description: 'The URL to a video demonstrating how to perform this exercise',
      type: 'string',
    }),
    defineField({
      name: 'isActive',
      title: 'Is Active',
      description: 'Whether this exercise is currently active and available for use',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'difficulty',
      media: 'image',
    },
  },
})
