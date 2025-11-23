import { defineField, defineType, defineArrayMember } from 'sanity'

export default defineType({
  name: 'workout',
  title: 'Workout',
  type: 'document',
  fields: [
    defineField({
      name: 'userId',
      title: 'User ID',
      description: 'The Clerk user ID of the user who performed this workout',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'The date and time when this workout was performed',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      description: 'The duration of the workout in seconds',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'exercises',
      title: 'Exercises',
      description: 'The exercises performed in this workout with their details',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'exerciseEntry',
          fields: [
            defineField({
              name: 'exercise',
              title: 'Exercise',
              description: 'The exercise that was performed',
              type: 'reference',
              to: [{ type: 'exercise' }],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'sets',
              title: 'Sets',
              description: 'The sets performed for this exercise',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'set',
                  fields: [
                    defineField({
                      name: 'reps',
                      title: 'Reps',
                      description: 'The number of repetitions performed',
                      type: 'number',
                      validation: (Rule) => Rule.min(0),
                    }),
                    defineField({
                      name: 'weight',
                      title: 'Weight',
                      description: 'The weight used for this exercise',
                      type: 'number',
                      validation: (Rule) => Rule.min(0),
                    }),
                    defineField({
                      name: 'unit',
                      title: 'Weight Unit',
                      description: 'The unit of measurement for the weight (pounds or kilograms)',
                      type: 'string',
                      options: {
                        list: [
                          { title: 'Lbs', value: 'lbs' },
                          { title: 'Kg', value: 'kg' },
                        ],
                        layout: 'radio',
                      },
                    }),
                  ],
                }),
              ],
            }),
          ],
          preview: {
            select: {
              exerciseName: 'exercise.name',
              sets: 'sets',
            },
            prepare({ exerciseName, sets }) {
              const setsCount = sets ? sets.length : 0
              const subtitle = setsCount > 0
                ? `${setsCount} set${setsCount !== 1 ? 's' : ''}`
                : 'No sets'
              return {
                title: exerciseName || 'Exercise',
                subtitle: subtitle,
              }
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      date: 'date',
      duration: 'duration',
      exerciseCount: 'exercises',
    },
    prepare({ date, duration, exerciseCount }) {
      const dateStr = date
        ? new Date(date).toLocaleDateString()
        : 'No date'
      const durationMinutes = duration
        ? Math.floor(duration / 60)
        : 0
      const exerciseCountStr = exerciseCount
        ? `${exerciseCount.length} exercise${exerciseCount.length !== 1 ? 's' : ''}`
        : 'No exercises'
      return {
        title: dateStr,
        subtitle: `${durationMinutes} min • ${exerciseCountStr}`,
      }
    },
  },
})
