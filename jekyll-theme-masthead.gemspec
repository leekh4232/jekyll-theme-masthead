# frozen_string_literal: true

Gem::Specification.new do |spec|
  spec.name          = "jekyll-theme-masthead"
  spec.version       = "1.1.0"
  spec.authors       = ["Lee Kwangho"]

  spec.summary       = "Masthead: a magazine-style Jekyll theme with a file-explorer sidebar and open-post tabs, based on Chirpy 7.2.4 by Cotes Chung."
  spec.description   = "Masthead is a modified version of jekyll-theme-chirpy 7.2.4, " \
                       "Copyright (c) 2019 Cotes Chung, MIT License. " \
                       "It is not an official Chirpy release and is not endorsed by its author."
  spec.homepage      = "https://github.com/leekh4232/jekyll-theme-masthead"
  spec.license       = "MIT"

  spec.files         = `git ls-files -z`.split("\x0").select { |f|
    f.match(%r!^((_(includes|layouts|sass|plugins|(data\/(locales|origin)))|assets|lib)\/|_data\/(contact|media|share)\.yml|README|LICENSE|THIRD_PARTY_NOTICES)!i)
  }

  spec.metadata = {
    "bug_tracker_uri"   => "https://github.com/leekh4232/jekyll-theme-masthead/issues",
    "documentation_uri" => "https://github.com/leekh4232/jekyll-theme-masthead/#readme",
    "source_code_uri"   => "https://github.com/leekh4232/jekyll-theme-masthead",
    "plugin_type"       => "theme"
  }

  spec.required_ruby_version = "~> 3.1"

  spec.add_runtime_dependency "jekyll", "~> 4.3"
  spec.add_runtime_dependency "jekyll-paginate", "~> 1.1"
  spec.add_runtime_dependency "jekyll-redirect-from", "~> 0.16"
  spec.add_runtime_dependency "jekyll-seo-tag", "~> 2.8"
  spec.add_runtime_dependency "jekyll-archives", "~> 2.2"
  spec.add_runtime_dependency "jekyll-sitemap", "~> 1.4"
  spec.add_runtime_dependency "jekyll-include-cache", "~> 0.2"

end
