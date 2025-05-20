require "test_helper"

class ChartsControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get charts_index_url
    assert_response :success
  end

  test "should get fetch_sales_data" do
    get charts_fetch_sales_data_url
    assert_response :success
  end
end
