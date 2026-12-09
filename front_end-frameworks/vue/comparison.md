
# React vs Vue — Framework Comparison

## Overview

The objective of this migration is to reproduce the same Agentic AI
landing page using Vue 3 while preserving the original React application's
design, features, accessibility and component-based architecture.

The Vue implementation uses the Composition API, Single File Components,
Vite, Tailwind CSS and Lucide icons.

## 1. Components

React components are JavaScript functions that return JSX.

Vue components are organized as Single File Components (SFCs), which
can contain a script, a template and optional component styles.

The existing architecture is preserved, including reusable UI
components, cards, layout components and page sections.

Vue separates component logic from its declarative template.
React combines JavaScript expressions and UI declarations through JSX.

## 2. Templates

React uses JSX, a syntax extension that allows developers to describe
user interfaces inside JavaScript.

Vue uses HTML-based templates compiled into rendering functions.

Examples:

- JSX className becomes the standard HTML class attribute.
- JSX expressions become Vue text interpolation or directive expressions.
- Dynamic attributes use v-bind or its shorthand, the colon.
- React children are replaced with Vue slots.

Both frameworks describe interfaces declaratively and update the
DOM according to application data.

## 3. Props

React components receive props through function parameters.

Vue components declare their props using defineProps(), which can
specify types, default values and required properties.

Both frameworks support one-way data flow from parent to child.

In this project, props are used in Button, SectionTitle, SocialLink,
StatCard, FeatureCard and InsightCard.

Vue named slots are also used to provide icon content to Button,
replacing React's JSX icon prop.

## 4. State Management

React uses useState() to store local component state.
Calling its setter schedules a new render.

Vue uses reactive references and reactive objects through ref()
and reactive(). Vue tracks reactive dependencies and schedules
updates when those dependencies change.

The mobile navigation state in Header uses ref().

The Contact form uses reactive() to store input values and ref()
to store its status message.

Its completion status uses computed() because it is derived
from the current form values.

No global state management library is necessary because the
interactive components manage independent local states.

## 5. Lifecycle

React function components can use useEffect() to synchronize with
external systems and return cleanup functions when required.

Vue provides lifecycle hooks such as onMounted(), onUpdated()
and onUnmounted(), as well as watch() and watchEffect() for
reactive side effects.

These APIs are not exact one-to-one equivalents.

The current landing page does not require custom lifecycle hooks
or effects because its behavior relies on local state,
event handlers and declarative rendering.

## 6. Conditional Rendering

React uses JavaScript expressions, including ternary operators
and logical operators, to render content conditionally.

Vue provides directives such as v-if, v-else-if and v-else.

The Header uses conditional rendering to switch between the Menu
and X icons according to the mobile navigation state.

Dynamic class bindings are also used to control the visibility
of the mobile navigation.

Vue additionally provides v-show, which changes element visibility
without removing the element from the DOM.

## 7. Dynamic Rendering

React uses JavaScript array methods such as map() to generate lists
of elements or components.

Vue uses the v-for directive.

Both frameworks use keys to identify list items across updates.

This project uses dynamic lists for navigation links, statistics,
agent steps, features, insights and footer links.

React can render a component stored in a JavaScript variable.
Vue uses the component element with the dynamic is binding.

FeatureCard uses this mechanism to render different Lucide icons.

## 8. Forms

The React form uses controlled inputs with value and onChange.

Vue uses v-model to synchronize form inputs with reactive state.

In the Contact component, the form values are stored in a reactive
object. A computed property determines whether all fields
contain non-whitespace values.

The form submission uses the prevent event modifier to prevent
the browser's default submission behavior.

Native HTML validation is preserved.

The contact form remains a demonstration form and does not
send messages to an external service.

## 9. Events

React event handlers use JSX attributes such as onClick and onSubmit.

Vue uses the v-on directive, commonly written with the @ shorthand.

React child components can communicate with their parents through
callback functions passed as props.

Vue supports custom component events through defineEmits().

In this project, NavigationLinks emits a navigate event when a
link is clicked. Header listens to this event and closes its
mobile menu.

The parent remains responsible for managing the menu state.

## 10. Project Organization

The Vue application preserves the original React component hierarchy.

Components remain grouped into four categories:

- ui: reusable interface components
- cards: reusable content cards
- layout: header, footer and navigation
- sections: the main landing page sections

React JSX files are replaced by Vue Single File Components.

Small helper components previously declared inside React files
are extracted into their own Vue files.

The application retains Vite, Tailwind CSS and the same visual design.
The React icon package is replaced by its Vue equivalent.

The entry point mounts the root component through Vue's createApp()
API instead of React's createRoot().

## 11. AI-Assisted Migration

AI assistance was used to support the initial Vue setup,
propose component translations and explain differences between
React and Vue.

The migration was organized component by component, starting
with reusable UI elements before assembling page sections
and interactive components.

The purpose of AI assistance is to improve productivity while
maintaining an understanding of the generated code and the
framework's underlying mechanisms.

All sections were tested using `npm run dev`.

From my perspective, Vue code is easier to read and understand than React code. The separation between JavaScript logic and HTML-based templates makes the structure of each component clearer to me.

At the beginning of the migration, I tried to implement SocialLink.vue on my own. However, I was still unfamiliar with Vue's syntax and mistakenly used a JSX return statement inside the Vue template.

With the help of AI-assisted tools, I identified and corrected my mistakes, particularly those related to template syntax and dynamic attribute binding. This helped me understand the difference between React's JSX approach and Vue's separation of JavaScript logic and HTML-based templates.

Throughout the migration, I used AI not only to generate code but also as a learning tool. I analyzed the proposed implementations, tested each component individually, answered technical questions, and completed quizzes to assess my understanding.

This approach allowed me to improve my understanding of component architecture, reactivity, state management, and communication between components rather than simply translating React syntax into Vue syntax.

## Conclusion

React and Vue share the same component-based and declarative approach
to building user interfaces.

The main differences in this migration concern template syntax,
reactivity, state updates, events and component composition.

The migration preserves the original application's architecture
and functional scope while adapting its implementation to the
Vue 3 programming model.

## References

- https://react.dev/learn
- https://vuejs.org/guide/introduction.html
- https://vuejs.org/guide/essentials/reactivity-fundamentals.html
- https://vuejs.org/guide/components/events.html
- https://vuejs.org/guide/essentials/forms.html