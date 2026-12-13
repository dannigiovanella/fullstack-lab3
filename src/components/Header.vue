<template>
  <!--
    WEBBPLATSENS HEADER
    Med logotyp och navigation
    -->

  <header class="site-header">
    <!--Container för innehållet-->
    <div class="header-container">
      <!--logotyp med länk till start -->
      <a href="/" class="logo">GameShelf<span>.</span></a>

      <!--Huvudmeny-->
      <nav class="main-nav">
        <RouterLink to="/" class="nav-link">Hem</RouterLink>
        <RouterLink to="/collection" class="nav-link">Spelsamling</RouterLink>
        <RouterLink to="/info" class="nav-link">Om oss</RouterLink>
      </nav>
    </div>
  </header>
</template>
