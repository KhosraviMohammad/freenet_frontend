'use client';

import { useState, useEffect } from 'react';
import { MissionConfigsResponse, MissionConfigResponse, MissionPriceCalculationRequest, MissionPriceCalculationResponse, PriceDetails } from '@/interfaces';
import { missionService } from '@/services/mission';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MissionServiceTable() {
  const [configs, setConfigs] = useState<MissionConfigsResponse | null>(null);
  const [selectedConfig, setSelectedConfig] = useState<MissionConfigResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [priceCalculation, setPriceCalculation] = useState<MissionPriceCalculationResponse | null>(null);
  const [calculationLoading, setCalculationLoading] = useState(false);

  useEffect(() => {
    loadMissionConfigs();
  }, []);

  const loadMissionConfigs = async () => {
    try {
      setLoading(true);
      const data = await missionService.getMissionConfigs();
      setConfigs(data);
    } catch (error) {
      console.error('Error loading mission configs:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMissionConfig = async (missionTypeId: string) => {
    try {
      const data = await missionService.getMissionConfig(missionTypeId);
      setSelectedConfig(data);
    } catch (error) {
      console.error('Error loading mission config:', error);
    }
  };

  const calculatePrice = async () => {
    if (!selectedConfig) return;

    const requestData: MissionPriceCalculationRequest = {
      typeId: selectedConfig.missionType.id,
      isRepetition: false,
      isMarketingSelection: false,
      userGroupIds: [],
      isConditionable: false,
      missionConditionValue: 0,
      missionOperationId: selectedConfig.missionContextConditions[0]?.operation[0]?.id || '',
      missionContextConditionId: selectedConfig.missionContextConditions[0]?.id || '',
      isScheduling: false,
      startTime: new Date().toISOString(),
      endTime: new Date().toISOString(),
      isCampaigning: false,
      startAtDate: new Date().toISOString(),
      endAtDate: new Date().toISOString(),
    };

    try {
      setCalculationLoading(true);
      const result = await missionService.calculateMissionPrice(requestData);
      setPriceCalculation(result);
    } catch (error) {
      console.error('Error calculating price:', error);
    } finally {
      setCalculationLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="text-center text-gray-500">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Mission Types */}
      <Card>
        <CardHeader>
          <CardTitle>انواع ماموریت</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {configs?.missionTypes.map((missionType) => (
              <div key={missionType.id} className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                <h3 className="font-semibold text-gray-800">{missionType.name}</h3>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="mt-2"
                  onClick={() => loadMissionConfig(missionType.id)}
                >
                  مشاهده جزئیات
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Mission Config */}
      {selectedConfig && (
        <Card>
          <CardHeader>
            <CardTitle>جزئیات ماموریت: {selectedConfig.missionType.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">شرایط زمینه ماموریت:</h4>
                <div className="space-y-2">
                  {selectedConfig.missionContextConditions.map((condition) => (
                    <div key={condition.id} className="border rounded-lg p-3">
                      <h5 className="font-medium text-gray-800">{condition.name}</h5>
                      <p className="text-sm text-gray-600">{condition.alias}</p>
                      <p className="text-sm text-gray-500">{condition.condition}</p>
                      <div className="mt-2">
                        <h6 className="text-sm font-medium text-gray-700">عملیات:</h6>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {condition.operation.map((op) => (
                            <span key={op.id} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                              {op.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button 
                onClick={calculatePrice} 
                disabled={calculationLoading}
                className="w-full"
              >
                {calculationLoading ? 'در حال محاسبه...' : 'محاسبه قیمت'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Price Calculation Result */}
      {priceCalculation && (
        <Card>
          <CardHeader>
            <CardTitle>نتیجه محاسبه قیمت</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {priceCalculation.totalPrice.toLocaleString()} تومان
                </div>
                <p className="text-gray-600">قیمت کل</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(priceCalculation.priceDetails).map(([key, details]: [string, PriceDetails]) => (
                  <div key={key} className="border rounded-lg p-3">
                    <h4 className="font-semibold text-gray-800">{key}</h4>
                    <div className="space-y-1 mt-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">قیمت پایه:</span>
                        <span className="text-sm font-medium">{details.basePrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">قیمت کل:</span>
                        <span className="text-sm font-medium">{details.totalPrice.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mission Target Types */}
      {configs?.missionTargetTypes && (
        <Card>
          <CardHeader>
            <CardTitle>انواع هدف ماموریت</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {configs.missionTargetTypes.map((targetType) => (
                <div key={targetType.id} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800">{targetType.name}</h3>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mission Config Prices */}
      {configs?.missionConfigPrices && (
        <Card>
          <CardHeader>
            <CardTitle>قیمت‌های پیکربندی ماموریت</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-right p-2">شناسه</th>
                    <th className="text-right p-2">نوع</th>
                    <th className="text-right p-2">قیمت</th>
                  </tr>
                </thead>
                <tbody>
                  {configs.missionConfigPrices.map((price) => (
                    <tr key={price.id} className="border-b">
                      <td className="p-2 text-sm">{price.id}</td>
                      <td className="p-2 text-sm">{price.type}</td>
                      <td className="p-2 text-sm font-medium">{price.value.toLocaleString()} تومان</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}


