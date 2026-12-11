<?php
// This file is generated. Do not modify it manually.
return array(
	'before-after' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/before-after',
		'version' => '0.1.0',
		'title' => 'Before / After',
		'category' => 'missing-blocks',
		'description' => 'Before / after image comparison with a horizontal or vertical slider, keyboard and touch friendly.',
		'keywords' => array(
			'before',
			'after',
			'comparison',
			'image',
			'slider',
			'compare'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'beforeId' => array(
				'type' => 'number',
				'default' => 0
			),
			'beforeUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'beforeAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'afterId' => array(
				'type' => 'number',
				'default' => 0
			),
			'afterUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'afterAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'beforeLabel' => array(
				'type' => 'string'
			),
			'afterLabel' => array(
				'type' => 'string'
			),
			'showLabels' => array(
				'type' => 'boolean',
				'default' => true
			),
			'orientation' => array(
				'type' => 'string',
				'default' => 'horizontal',
				'enum' => array(
					'horizontal',
					'vertical'
				)
			),
			'start' => array(
				'type' => 'number',
				'default' => 50
			),
			'ratio' => array(
				'type' => 'string',
				'default' => '16/9',
				'enum' => array(
					'16/9',
					'3/2',
					'4/3',
					'1/1',
					'auto'
				)
			),
			'handle' => array(
				'type' => 'string',
				'default' => 'circle',
				'enum' => array(
					'circle',
					'line'
				)
			),
			'followPointer' => array(
				'type' => 'boolean',
				'default' => false
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true
			),
			'__experimentalBorder' => array(
				'radius' => true,
				'color' => true,
				'width' => true,
				'style' => true
			),
			'shadow' => true
		),
		'example' => array(
			'attributes' => array(
				'start' => 45
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'callout' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/callout',
		'version' => '0.5.0',
		'title' => 'Callout',
		'category' => 'missing-blocks',
		'description' => 'Highlighted box for a tip, a warning, key takeaways or a note. Six types, four styles, any blocks inside, no JavaScript.',
		'keywords' => array(
			'notice',
			'alert',
			'tip',
			'warning',
			'info',
			'note',
			'takeaways',
			'box',
			'admonition'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'type' => array(
				'type' => 'string',
				'default' => 'info',
				'enum' => array(
					'info',
					'tip',
					'success',
					'warning',
					'danger',
					'note'
				)
			),
			'variant' => array(
				'type' => 'string',
				'default' => 'soft',
				'enum' => array(
					'soft',
					'outline',
					'solid',
					'minimal'
				)
			),
			'title' => array(
				'type' => 'string',
				'default' => ''
			),
			'showTitle' => array(
				'type' => 'boolean',
				'default' => true
			),
			'showIcon' => array(
				'type' => 'boolean',
				'default' => true
			),
			'icon' => array(
				'type' => 'string',
				'default' => ''
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'align' => array(
				'wide'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'typography' => array(
				'fontSize' => true
			)
		),
		'example' => array(
			'attributes' => array(
				'type' => 'tip',
				'title' => 'Good to know'
			),
			'innerBlocks' => array(
				array(
					'name' => 'core/paragraph',
					'attributes' => array(
						'content' => 'Blocks only load their CSS on the pages that use them.'
					)
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'render' => 'file:./render.php'
	),
	'countdown' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/countdown',
		'version' => '0.5.0',
		'title' => 'Countdown',
		'category' => 'missing-blocks',
		'description' => 'Countdown to a date for an offer, a launch or an event: cards, solid or minimal style, then a message or nothing once it ends. Numbers are correct even without JavaScript.',
		'keywords' => array(
			'countdown',
			'timer',
			'deadline',
			'launch',
			'offer',
			'urgency',
			'event'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'endDate' => array(
				'type' => 'string',
				'default' => ''
			),
			'label' => array(
				'type' => 'string',
				'default' => ''
			),
			'variant' => array(
				'type' => 'string',
				'default' => 'cards',
				'enum' => array(
					'cards',
					'solid',
					'minimal'
				)
			),
			'size' => array(
				'type' => 'string',
				'default' => 'medium',
				'enum' => array(
					'small',
					'medium',
					'large'
				)
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			),
			'textAlign' => array(
				'type' => 'string',
				'default' => 'center',
				'enum' => array(
					'left',
					'center',
					'right'
				)
			),
			'showDays' => array(
				'type' => 'boolean',
				'default' => true
			),
			'showSeconds' => array(
				'type' => 'boolean',
				'default' => true
			),
			'unitLabels' => array(
				'type' => 'string',
				'default' => 'full',
				'enum' => array(
					'full',
					'short',
					'none'
				)
			),
			'onExpire' => array(
				'type' => 'string',
				'default' => 'message',
				'enum' => array(
					'message',
					'hide',
					'zero'
				)
			),
			'expiredMessage' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'align' => array(
				'wide'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'example' => array(
			'attributes' => array(
				'endDate' => '2030-01-01T00:00:00',
				'label' => 'Offer ends in'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'cta-banner' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/cta-banner',
		'version' => '0.5.0',
		'title' => 'CTA Banner',
		'category' => 'missing-blocks',
		'description' => 'Call-to-action section: kicker, title, text, buttons and a reassurance line. Centered, split or with an image; gradient, dark, soft or light background. No JavaScript.',
		'keywords' => array(
			'call to action',
			'cta',
			'banner',
			'button',
			'signup',
			'conversion',
			'promo'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'layout' => array(
				'type' => 'string',
				'default' => 'center',
				'enum' => array(
					'center',
					'split',
					'media'
				)
			),
			'variant' => array(
				'type' => 'string',
				'default' => 'gradient',
				'enum' => array(
					'gradient',
					'dark',
					'soft',
					'light'
				)
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			),
			'kicker' => array(
				'type' => 'string',
				'default' => ''
			),
			'title' => array(
				'type' => 'string',
				'default' => ''
			),
			'titleTag' => array(
				'type' => 'string',
				'default' => 'h2',
				'enum' => array(
					'h2',
					'h3',
					'p'
				)
			),
			'text' => array(
				'type' => 'string',
				'default' => ''
			),
			'note' => array(
				'type' => 'string',
				'default' => ''
			),
			'mediaId' => array(
				'type' => 'number',
				'default' => 0
			),
			'mediaUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'mediaAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'mediaPosition' => array(
				'type' => 'string',
				'default' => 'right',
				'enum' => array(
					'left',
					'right'
				)
			),
			'decor' => array(
				'type' => 'boolean',
				'default' => true
			)
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'example' => array(
			'attributes' => array(
				'kicker' => 'Free version',
				'title' => 'Build faster pages today',
				'text' => 'Native blocks, no page builder, no jQuery.',
				'note' => 'No credit card · Cancel anytime'
			),
			'innerBlocks' => array(
				array(
					'name' => 'core/buttons',
					'innerBlocks' => array(
						array(
							'name' => 'core/button',
							'attributes' => array(
								'text' => 'Get started'
							)
						)
					)
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'render' => 'file:./render.php'
	),
	'faq-item' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/faq-item',
		'version' => '0.2.0',
		'title' => 'Question',
		'category' => 'missing-blocks',
		'parent' => array(
			'missing-blocks/smart-faq'
		),
		'description' => 'An FAQ question: title, category and answer (any blocks).',
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'question' => array(
				'type' => 'string',
				'default' => ''
			),
			'category' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'render' => 'file:./render.php'
	),
	'icon-list' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/icon-list',
		'version' => '0.3.0',
		'title' => 'Icon List',
		'category' => 'missing-blocks',
		'description' => 'List with icons instead of bullets: benefits, what is included, pros and cons. One to three columns, no JavaScript.',
		'keywords' => array(
			'list',
			'checklist',
			'features',
			'benefits',
			'pros',
			'cons',
			'bullets'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'items' => array(
				'type' => 'array',
				'default' => array(
					
				),
				'items' => array(
					'type' => 'object'
				)
			),
			'icon' => array(
				'type' => 'string',
				'default' => 'check'
			),
			'variant' => array(
				'type' => 'string',
				'default' => 'soft',
				'enum' => array(
					'plain',
					'soft',
					'solid'
				)
			),
			'columns' => array(
				'type' => 'number',
				'default' => 1
			),
			'size' => array(
				'type' => 'string',
				'default' => 'm',
				'enum' => array(
					's',
					'm',
					'l'
				)
			),
			'dividers' => array(
				'type' => 'boolean',
				'default' => false
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'typography' => array(
				'fontSize' => true
			)
		),
		'example' => array(
			'attributes' => array(
				'items' => array(
					array(
						'text' => '<strong>12 blocks</strong> ready to use',
						'icon' => ''
					),
					array(
						'text' => 'No page builder',
						'icon' => ''
					),
					array(
						'text' => 'Updates for one year',
						'icon' => ''
					)
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'render' => 'file:./render.php'
	),
	'interactive-card' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/interactive-card',
		'version' => '0.1.0',
		'title' => 'Interactive Card',
		'category' => 'missing-blocks',
		'description' => 'Interactive content card: classic, frosted glass, overlay, 3D flip, horizontal or expandable.',
		'keywords' => array(
			'card',
			'flip',
			'glass',
			'overlay',
			'box'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'variant' => array(
				'type' => 'string',
				'default' => 'classic',
				'enum' => array(
					'classic',
					'glass',
					'overlay',
					'flip',
					'horizontal',
					'expandable'
				)
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			),
			'hover' => array(
				'type' => 'string',
				'default' => 'lift',
				'enum' => array(
					'lift',
					'glow',
					'zoom',
					'none'
				)
			),
			'icon' => array(
				'type' => 'string',
				'default' => 'sparkles'
			),
			'mediaId' => array(
				'type' => 'number',
				'default' => 0
			),
			'mediaUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'mediaAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'badge' => array(
				'type' => 'string',
				'default' => ''
			),
			'kicker' => array(
				'type' => 'string',
				'default' => ''
			),
			'title' => array(
				'type' => 'string',
				'default' => ''
			),
			'titleTag' => array(
				'type' => 'string',
				'default' => 'h3',
				'enum' => array(
					'h2',
					'h3',
					'h4',
					'p'
				)
			),
			'text' => array(
				'type' => 'string',
				'default' => ''
			),
			'ctaText' => array(
				'type' => 'string',
				'default' => ''
			),
			'url' => array(
				'type' => 'string',
				'default' => ''
			),
			'opensInNewTab' => array(
				'type' => 'boolean',
				'default' => false
			),
			'linkWholeCard' => array(
				'type' => 'boolean',
				'default' => true
			),
			'backTitle' => array(
				'type' => 'string',
				'default' => ''
			),
			'backText' => array(
				'type' => 'string',
				'default' => ''
			),
			'moreLabel' => array(
				'type' => 'string'
			),
			'moreText' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'color' => array(
				'background' => true,
				'gradients' => true,
				'text' => true
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'__experimentalBorder' => array(
				'radius' => true,
				'color' => true,
				'width' => true,
				'style' => true
			),
			'shadow' => true,
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true
			),
			'dimensions' => array(
				'minHeight' => true
			)
		),
		'variations' => array(
			array(
				'name' => 'classic',
				'title' => 'Classic card',
				'description' => 'Image, title, text and button.',
				'isDefault' => true,
				'attributes' => array(
					'variant' => 'classic'
				),
				'isActive' => array(
					'variant'
				),
				'scope' => array(
					'inserter',
					'transform'
				)
			),
			array(
				'name' => 'glass',
				'title' => 'Frosted glass card',
				'description' => 'Blurred background and glowing border, ideal on dark backgrounds.',
				'attributes' => array(
					'variant' => 'glass'
				),
				'isActive' => array(
					'variant'
				),
				'scope' => array(
					'inserter',
					'transform'
				)
			),
			array(
				'name' => 'overlay',
				'title' => 'Overlay card',
				'description' => 'Text over the image with a gradient overlay.',
				'attributes' => array(
					'variant' => 'overlay'
				),
				'isActive' => array(
					'variant'
				),
				'scope' => array(
					'inserter',
					'transform'
				)
			),
			array(
				'name' => 'flip',
				'title' => '3D flip card',
				'description' => 'The card flips on hover, keyboard focus or tap.',
				'attributes' => array(
					'variant' => 'flip'
				),
				'isActive' => array(
					'variant'
				),
				'scope' => array(
					'inserter',
					'transform'
				)
			),
			array(
				'name' => 'horizontal',
				'title' => 'Horizontal card',
				'description' => 'Image on the left, content on the right; stacks on mobile.',
				'attributes' => array(
					'variant' => 'horizontal'
				),
				'isActive' => array(
					'variant'
				),
				'scope' => array(
					'inserter',
					'transform'
				)
			),
			array(
				'name' => 'expandable',
				'title' => 'Expandable card',
				'description' => 'Secondary content collapsed, no JavaScript needed.',
				'attributes' => array(
					'variant' => 'expandable'
				),
				'isActive' => array(
					'variant'
				),
				'scope' => array(
					'inserter',
					'transform'
				)
			)
		),
		'example' => array(
			'attributes' => array(
				'variant' => 'glass',
				'kicker' => 'Missing Blocks',
				'title' => 'Interactive Card',
				'text' => 'Six variants, one block.',
				'ctaText' => 'Discover'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'render' => 'file:./render.php'
	),
	'lite-video' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/lite-video',
		'version' => '0.3.0',
		'title' => 'Lite Video',
		'category' => 'missing-blocks',
		'description' => 'YouTube or Vimeo video that loads nothing until the visitor clicks play: a local thumbnail instead of a heavy player, no third-party cookies before playback.',
		'keywords' => array(
			'video',
			'youtube',
			'vimeo',
			'embed',
			'lazy',
			'performance',
			'privacy'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'url' => array(
				'type' => 'string',
				'default' => ''
			),
			'title' => array(
				'type' => 'string',
				'default' => ''
			),
			'posterId' => array(
				'type' => 'number',
				'default' => 0
			),
			'posterUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'ratio' => array(
				'type' => 'string',
				'default' => '16/9',
				'enum' => array(
					'16/9',
					'4/3',
					'1/1',
					'9/16',
					'21/9'
				)
			),
			'duration' => array(
				'type' => 'string',
				'default' => ''
			),
			'start' => array(
				'type' => 'number',
				'default' => 0
			),
			'privacy' => array(
				'type' => 'boolean',
				'default' => true
			),
			'showTitle' => array(
				'type' => 'boolean',
				'default' => true
			),
			'playStyle' => array(
				'type' => 'string',
				'default' => 'circle',
				'enum' => array(
					'circle',
					'pill'
				)
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'logo-showcase' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/logo-showcase',
		'version' => '0.2.0',
		'title' => 'Logo Showcase',
		'category' => 'missing-blocks',
		'description' => 'Client or partner logos in a grid or a scrolling marquee, consistent sizes, grayscale at rest.',
		'keywords' => array(
			'logos',
			'clients',
			'partners',
			'marquee',
			'ticker',
			'carousel'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'logos' => array(
				'type' => 'array',
				'default' => array(
					
				),
				'items' => array(
					'type' => 'object'
				)
			),
			'layout' => array(
				'type' => 'string',
				'default' => 'marquee',
				'enum' => array(
					'marquee',
					'grid'
				)
			),
			'columns' => array(
				'type' => 'number',
				'default' => 5
			),
			'logoHeight' => array(
				'type' => 'number',
				'default' => 40
			),
			'gap' => array(
				'type' => 'number',
				'default' => 56
			),
			'grayscale' => array(
				'type' => 'boolean',
				'default' => true
			),
			'tiles' => array(
				'type' => 'boolean',
				'default' => false
			),
			'speed' => array(
				'type' => 'number',
				'default' => 30
			),
			'direction' => array(
				'type' => 'string',
				'default' => 'left',
				'enum' => array(
					'left',
					'right'
				)
			),
			'pauseOnHover' => array(
				'type' => 'boolean',
				'default' => true
			),
			'fadeEdges' => array(
				'type' => 'boolean',
				'default' => true
			),
			'newTab' => array(
				'type' => 'boolean',
				'default' => false
			),
			'label' => array(
				'type' => 'string'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'color' => array(
				'background' => true,
				'gradients' => true,
				'text' => false
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'smart-faq' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/smart-faq',
		'version' => '0.2.0',
		'title' => 'Smart FAQ',
		'category' => 'missing-blocks',
		'description' => 'Accordion FAQ with instant search, category filters, deep links and structured data.',
		'keywords' => array(
			'faq',
			'questions',
			'accordion',
			'search',
			'schema'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'showSearch' => array(
				'type' => 'boolean',
				'default' => true
			),
			'searchPlaceholder' => array(
				'type' => 'string'
			),
			'showFilters' => array(
				'type' => 'boolean',
				'default' => true
			),
			'allLabel' => array(
				'type' => 'string'
			),
			'singleOpen' => array(
				'type' => 'boolean',
				'default' => false
			),
			'openFirst' => array(
				'type' => 'boolean',
				'default' => false
			),
			'schema' => array(
				'type' => 'boolean',
				'default' => true
			),
			'emptyText' => array(
				'type' => 'string'
			),
			'style' => array(
				'type' => 'string',
				'default' => 'cards',
				'enum' => array(
					'cards',
					'minimal'
				)
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'align' => array(
				'wide'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'stats' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/stats',
		'version' => '0.3.0',
		'title' => 'Stats Counter',
		'category' => 'missing-blocks',
		'description' => 'Key figures that count up when they come into view: prefix, suffix, icon and label. The final numbers are readable without JavaScript.',
		'keywords' => array(
			'counter',
			'numbers',
			'figures',
			'statistics',
			'kpi',
			'facts'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'items' => array(
				'type' => 'array',
				'default' => array(
					
				),
				'items' => array(
					'type' => 'object'
				)
			),
			'columns' => array(
				'type' => 'number',
				'default' => 4
			),
			'variant' => array(
				'type' => 'string',
				'default' => 'plain',
				'enum' => array(
					'plain',
					'cards',
					'divided'
				)
			),
			'textAlign' => array(
				'type' => 'string',
				'default' => 'center',
				'enum' => array(
					'left',
					'center'
				)
			),
			'gradientNumbers' => array(
				'type' => 'boolean',
				'default' => true
			),
			'animate' => array(
				'type' => 'boolean',
				'default' => true
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'color' => array(
				'background' => true,
				'gradients' => true,
				'text' => false
			)
		),
		'example' => array(
			'attributes' => array(
				'items' => array(
					array(
						'value' => '12',
						'suffix' => '',
						'label' => 'blocks'
					),
					array(
						'value' => '98',
						'suffix' => '%',
						'label' => 'satisfaction'
					),
					array(
						'value' => '2',
						'suffix' => ' min',
						'label' => 'to install'
					)
				),
				'columns' => 3
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'table-of-contents' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/table-of-contents',
		'version' => '0.3.0',
		'title' => 'Table of Contents',
		'category' => 'missing-blocks',
		'description' => 'Automatic table of contents built from the page headings: numbered, collapsible, highlights the section being read. Works without JavaScript.',
		'keywords' => array(
			'toc',
			'summary',
			'contents',
			'headings',
			'anchor',
			'navigation'
		),
		'textdomain' => 'judela-content-blocks',
		'usesContext' => array(
			'postId',
			'postType'
		),
		'attributes' => array(
			'title' => array(
				'type' => 'string'
			),
			'levels' => array(
				'type' => 'array',
				'default' => array(
					2,
					3
				),
				'items' => array(
					'type' => 'number'
				)
			),
			'numbered' => array(
				'type' => 'boolean',
				'default' => true
			),
			'collapsible' => array(
				'type' => 'boolean',
				'default' => true
			),
			'startOpen' => array(
				'type' => 'boolean',
				'default' => true
			),
			'sticky' => array(
				'type' => 'boolean',
				'default' => false
			),
			'scrollSpy' => array(
				'type' => 'boolean',
				'default' => true
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'align' => array(
				'wide'
			),
			'anchor' => true,
			'html' => false,
			'multiple' => false,
			'spacing' => array(
				'margin' => true
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'testimonials' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'missing-blocks/testimonials',
		'version' => '0.3.0',
		'title' => 'Testimonials',
		'category' => 'missing-blocks',
		'description' => 'Customer reviews in a grid or a lightweight carousel: quote, star rating, photo or initials, name and role.',
		'keywords' => array(
			'reviews',
			'testimonial',
			'quote',
			'rating',
			'stars',
			'social proof',
			'carousel'
		),
		'textdomain' => 'judela-content-blocks',
		'attributes' => array(
			'items' => array(
				'type' => 'array',
				'default' => array(
					
				),
				'items' => array(
					'type' => 'object'
				)
			),
			'layout' => array(
				'type' => 'string',
				'default' => 'grid',
				'enum' => array(
					'grid',
					'carousel'
				)
			),
			'columns' => array(
				'type' => 'number',
				'default' => 3
			),
			'variant' => array(
				'type' => 'string',
				'default' => 'card',
				'enum' => array(
					'card',
					'bubble',
					'minimal'
				)
			),
			'showRating' => array(
				'type' => 'boolean',
				'default' => true
			),
			'showQuoteMark' => array(
				'type' => 'boolean',
				'default' => true
			),
			'accent' => array(
				'type' => 'string',
				'default' => 'royal',
				'enum' => array(
					'royal',
					'violet',
					'ocean',
					'sunset',
					'mono'
				)
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'example' => array(
			'attributes' => array(
				'columns' => 2,
				'items' => array(
					array(
						'quote' => 'Our pricing page finally looks the way we wanted, without a page builder.',
						'name' => 'Claire Martin',
						'role' => 'Founder, Lumea',
						'rating' => 5
					),
					array(
						'quote' => 'Set up in ten minutes, and the site is still just as fast.',
						'name' => 'Hugo Petit',
						'role' => 'Freelance developer',
						'rating' => 5
					)
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => array(
			'missing-blocks-common',
			'file:./style-index.css'
		),
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	)
);
