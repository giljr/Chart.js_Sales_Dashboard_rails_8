puts "Seeding..."

['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].each do |mon|
 Sale.create(month: mon, amount: rand(11111..999999))
end

puts "Seeding done."