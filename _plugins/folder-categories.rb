#!/usr/bin/env ruby
#
# A post without categories takes them from its folder:
# _posts/Guide/Writing/2026-01-01-post.md -> [Guide, Writing]

Jekyll::Hooks.register :site, :post_read do |site|
  site.posts.docs.each do |post|
    next unless Array(post.data['categories']).empty?

    folder = File.dirname(post.relative_path.sub(%r{\A.*?_posts/}, ''))
    post.data['categories'] = folder.split('/') unless folder == '.'
  end
end
