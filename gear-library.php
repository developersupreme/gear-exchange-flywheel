<?php
/**
 * gear-library
 */
$classes = '';
if ( ! empty( $block['className'] ) ) {
	$classes = ' ' . $block['className'];
}
$anchor = '';
if ( ! empty( $block['anchor'] ) ) {
	$anchor = ' id="' . sanitize_title( $block['anchor'] ) . '"';
}
$intro = get_field( 'intro' );

/* Conditionally render new gear exchange */
$new_exchange = 'enabled';
if ($new_exchange == 'enabled'){
	?>
		<section class="gear-library">
<!--			<iframe src="https://cdn.flywheel.io/apps/gear-exchange/e29e0662de21494f9e4d1bf6379569d7de7f03af/gear-exchange/index.html" style="width: 100%; height: 100vh; border: none;">
			</iframe>-->
            <app-root></app-root>
        </section>
    <?php
} else {
?>


<section class="gear-library bg-dark-gradient<?php echo esc_attr( $classes ); ?>"<?php echo $anchor; ?>
		 ng-app="exchange">
	<div class="container">
		<?php if ( ! empty( $intro ) ) : ?>
			<div class="row justify-content-center">
				<div class="col-lg-8">
					<div class="intro">
						<?php echo $intro; ?>
					</div>
				</div>
			</div>
		<?php endif; ?>
		<div class="row justify-content-center">
			<div class="col-lg-7">

				<div ng-controller="ExchangeCtrl">

					<div class="content">
						<input type="text" class="form-control" ng-model="gearFilter" id="searchInput"
							   placeholder="Search Gear Library..." ng-model="test">
					</div>

					<!-- Content -->
					<div class="content" ng-repeat="gear in gears | filter: gearFilter">

						<!-- Card -->
						<div class="card">
							<div class="card-body">

								<!-- Top Section -->
								<h3 class="card-title">{{gear.versions[gear.index].label}}</h3>
								<p class="card-text">{{gear.versions[gear.index].description}}</p>

								<!-- Meta -->
								<div class="row">
									<div class="col-md-6">
										<strong>Author:</strong><br>
										<p>{{gear.versions[gear.index].author}}</p>
									</div>
									<div class="col-md-6">
										<strong>Maintainer:</strong><br>
										<p>{{gear.versions[gear.index].maintainer}}</p>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6">
										<strong class="padded">License:</strong><br>
										<p>{{gear.versions[gear.index].license}}</p>
									</div>
									<div class="col-md-6">
										<strong class="padded">Version:</strong><br>
										<select
												ng-model="gear.index"
												ng-options="version.index as version.version for version in gear.versions"
										>
										</select>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6">
										<strong>URL:</strong><br>
										<p><a href="{{gear.versions[gear.index].url}}" target="blank"
											  rel="noopener noreferrer">{{gear.versions[gear.index].url}}</a></p>
									</div>
									<div class="col-md-6">
										<strong>Source:</strong><br>
										<p><a href="{{gear.versions[gear.index].source}}" target="blank"
											  rel="noopener noreferrer">{{gear.versions[gear.index].source}}</a></p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
<?php
	}
?>
