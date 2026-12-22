<?php

function categoriesMenu()
{
  $categories = list_categories();
  $activeCategory = (!is_search() && get_the_category()) ? get_the_category()[0]->cat_ID : 0;
  $activePost = (is_single() ? get_the_ID() : 0);

  if (!empty($categories)) {
    echo '<nav class="l-menu" aria-label="Categorias da documentação">';
    echo '<ul>';

    foreach ($categories as $categoria_completa) {
      $categoryId = $categoria_completa['id'];
      $categoryName = esc_html($categoria_completa['nome']);
      $categoryIcon = isset($categoria_completa['icone']) ? esc_url($categoria_completa['icone']) : '';

      echo '<li class="js-submenu-item">';
      echo '<span class="l-menu__category js-submenu-link ' . ($activeCategory === $categoryId ? "is-active is-submenu-open" : "") . '" role="button" tabindex="0" aria-expanded="' . ($activeCategory === $categoryId ? "true" : "false") . '" title="' . $categoryName . '">';

      if ($categoryIcon) {
        echo '<span class="l-menu__icon">';
        echo '<img src="' . $categoryIcon . '" alt="' . $categoryName . '" title="' . $categoryName . '" class="l-home__api-icon" loading="lazy" width="30" height="30">';
        echo '</span>';
      }

      echo '<p>' . $categoryName . '</p>';
      echo '</span>';

      echo '<ul class="l-menu__submenu js-submenu ' . ($activeCategory === $categoryId ? "is-submenu-open" : "") . '">';

      $posts = get_posts_by_category($categoryId);
      foreach ($posts as $post) {
        $postId = $post['id'];
        $postLink = esc_url($post['link']);
        $postTitle = esc_html($post['title']);

        echo '<li><a class="' . ($activePost === $postId ? 'is-active' : '') . '" href="' . $postLink . '" title="' . $postTitle . '">' . $postTitle . '</a></li>';
      }

      echo '</ul>';
      echo '</li>';
    }

    echo '</ul>';
    echo '</nav>';
  }
}

// Retorna o artigo anterior e o próximo seguindo a mesma ordem do menu lateral
function get_menu_adjacent_posts($post_id)
{
  $categories = list_categories();
  $menu_category_ids = array_column($categories, 'id');
  $ordered_ids = array();

  foreach ($categories as $category) {
    foreach (get_posts_by_category($category['id']) as $post) {
      // Um artigo em várias categorias conta só uma vez, na categoria que o menu destaca como ativa
      $post_categories = get_the_category($post['id']);
      $main_category_id = !empty($post_categories) ? $post_categories[0]->term_id : 0;

      if (in_array($main_category_id, $menu_category_ids, true) && $main_category_id !== $category['id']) {
        continue;
      }

      if (!in_array($post['id'], $ordered_ids, true)) {
        $ordered_ids[] = $post['id'];
      }
    }
  }

  $position = array_search($post_id, $ordered_ids, true);

  if ($position === false) {
    return array('previous' => null, 'next' => null);
  }

  return array(
    'previous' => isset($ordered_ids[$position - 1]) ? get_post($ordered_ids[$position - 1]) : null,
    'next' => isset($ordered_ids[$position + 1]) ? get_post($ordered_ids[$position + 1]) : null,
  );
}
