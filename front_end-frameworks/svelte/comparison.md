# React vs Vue vs Svelte — Framework Comparison

## 1. Overall Comparison

React, Vue and Svelte share a component-based and declarative approach to frontend development.

They provide mechanisms for receiving data, managing state, handling events and rendering dynamic interfaces.

However, they use different syntaxes and reactivity models. React schedules component renders after state updates, Vue tracks reactive dependencies, and Svelte combines compilation with fine-grained runtime reactivity.

## 2. Svelte Components

Svelte components are defined in `.svelte` files containing JavaScript logic, markup and optional styles.

Like Vue Single File Components, Svelte separates component logic from its markup. However, Svelte does not require a separate template element.

The existing architecture is preserved through reusable UI components, cards, layout components and page sections.

Personally, I find Svelte even easier to understand than Vue. This may be because the PLD helped me develop a deeper understanding of Vue's programming model. As a result, I can now recognize similar patterns in Svelte and identify framework-specific differences simply by reading the code.

## 3. Templates and Syntax

React uses JSX, Vue uses HTML-based templates with directives, and Svelte uses HTML-based templates with JavaScript expressions and template blocks.

Svelte's syntax shares similarities with both frameworks.

Like React, it uses curly braces for JavaScript expressions. Like Vue, it separates the template from the component's JavaScript logic.

Svelte 5 also introduces snippets. In this project, the Button component uses snippets to render its children and optional icon, replacing React children and Vue slots.

Svelte's template syntax reminds me of React, particularly its use of curly braces to embed JavaScript expressions directly within the markup.

## 4. Props and Data Flow

React components receive props through function parameters.

Vue components declare props using defineProps(), whereas Svelte 5 uses $props().

Svelte allows props to be destructured directly and supports default values through JavaScript destructuring.

All three frameworks support parent-to-child data flow.

The NavigationLinks component receives a callback from Header and invokes it when a navigation link is selected. This approach resembles React callback props, whereas the Vue implementation uses custom component events.

I find Svelte's approach to prop destructuring more intuitive and natural to read. It feels closer to standard JavaScript and requires less boilerplate than Vue's explicit prop declarations.

## 5. State and Reactivity

React manages local state through useState(), Vue uses ref() and reactive(), and Svelte 5 uses $state().

Svelte allows reactive variables to be updated directly without requiring a React setter or Vue's .value syntax.

The mobile navigation state in Header demonstrates this difference.

In Contact, $state() stores the form values and status message, while $derived() determines whether all fields have been completed.

This demonstrates the distinction between source state and derived state.

## 6. Rendering Logic

React uses JavaScript expressions and array methods such as map() to render conditional content and lists.

Vue provides v-if and v-for directives, while Svelte uses if and each blocks.

The Header component uses conditional rendering to switch between the Menu and X icons.

Features, Insights and NavigationLinks use keyed each blocks to identify and render list items.

Svelte also supports dynamic components and dynamic HTML elements, as demonstrated by FeatureCard and SectionTitle.

## 7. Lifecycle and Side Effects

React provides useEffect() for synchronization with external systems.

Vue provides lifecycle hooks such as onMounted(), as well as watch() and watchEffect() for reactive side effects.

Svelte provides onMount() for component initialization and $effect() for reactive side effects.

These mechanisms are conceptually related but are not exact equivalents.

The current application does not require custom lifecycle hooks or reactive effects because its interactions can be handled directly through local state, derived values and event handlers.

## 8. Forms and Events

React uses controlled inputs with value and onChange.

Vue uses v-model, while Svelte uses bind:value to synchronize form inputs with reactive state.

Svelte handles native events using attributes such as onclick, oninput and onsubmit.

The form submission handler calls preventDefault() to prevent the browser's default submission behavior.

The validation logic is extracted into a framework-independent JavaScript function, allowing it to be tested separately from the user interface.

The contact form remains a demonstration form.

## 9. Project Organization

The Svelte implementation preserves the component hierarchy of the React and Vue applications.

Components remain separated into UI elements, cards, layout components and page sections.

The main entry point uses Svelte's mount() function instead of React's createRoot() or Vue's createApp().

Vite, Tailwind CSS and Bootstrap Icons remain shared technologies, while the Lucide package is adapted to the framework.

## 10. AI-Assisted Migration

ChatGPT was used to provide component translations, compare framework-specific syntax and explain the mechanisms introduced by Svelte 5.

The existing React and Vue implementations serve as references for the application's architecture, design and behavior.

A well-structured project makes framework migration easier because reusable components and independent JavaScript logic can be identified and adapted separately.

AI-generated code must still be reviewed to ensure that the resulting application preserves its intended functionality and follows the target framework's conventions.

I initially set up the Svelte project independently and successfully obtained a working development environment. However, applying additional AI-generated configuration commands introduced some issues that required further adjustments. This explains the relatively high number of commits during the initial setup phase.

This experience highlighted the importance of reviewing AI-generated instructions in the context of an existing configuration rather than applying them systematically. Despite these initial difficulties, I successfully completed and tested the migration, and the application works as expected.

During the migration, I also encountered several non-blocking type diagnostics in VS Code, even though the application worked correctly. I identified that the default Svelte project configuration enabled static type checking for JavaScript files.

Since this project focuses on JavaScript rather than TypeScript, I adjusted the configuration to better match its technical scope while preserving ESLint and functional testing.

This helped me understand the distinction between static type checking, linting, compilation and runtime behavior.

## 11. Professional Perspective

This project demonstrates that understanding frontend architecture is more transferable than memorizing framework-specific syntax.

Concepts such as component responsibilities, data flow, reactive state, derived values and event handling remain relevant across frameworks.

AI-assisted development can reduce the time required to adapt to a new ecosystem, but developers must remain capable of understanding, testing and debugging the generated code.

## Conclusion

React, Vue and Svelte address similar frontend development problems through different programming models.

Comparing their implementations helps distinguish fundamental frontend concepts from framework-specific syntax and abstractions.

## References

- https://react.dev/learn
- https://vuejs.org/guide/introduction.html
- https://svelte.dev/docs/svelte/overview
- https://svelte.dev/docs/svelte/$state
- https://svelte.dev/docs/svelte/$derived
- https://svelte.dev/docs/svelte/$props
- https://svelte.dev/docs/svelte/snippet
- https://svelte.dev/docs/svelte/lifecycle-hooks
