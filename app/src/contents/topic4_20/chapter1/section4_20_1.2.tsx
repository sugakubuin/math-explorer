import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420b } from '../figures/Figures';

export default function SampleMeanVariance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">データを要約するとき、最初に思いつくのは中心の位置とばらつきの大きさです。中心には平均値が、ばらつきには平均値からのずれの2乗の平均が使われます。これらは母集団の平均と分散を推し量る道具になります。</p>

            <p className="leading-relaxed">ここで確かめたいのは、この2つの量がどのくらい信用できるかです。標本は偶然に左右されるので、平均値も毎回違う値になります。その値が母平均の周りにどう散らばるかを、母集団の分布の形を特定せずに調べます。必要なのは平均と分散の存在だけです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と平方和の分解</h2>

            <ContentBox type="definition" title="Definition 1.2-1 (標本平均と標本分散)">
                <p>実数値の標本 <InlineMath math="X_1, \dots, X_n" /> に対して、次を<b>標本平均</b>という。</p>
                <BlockMath math="\bar{X} = \frac{1}{n} \sum_{i=1}^n X_i" />
                <p className="mt-2"><InlineMath math="n \geq 2" /> のとき、次の <InlineMath math="S^2" /> を<b>不偏分散</b>という。</p>
                <BlockMath math="S^2 = \frac{1}{n-1} \sum_{i=1}^n (X_i - \bar{X})^2" />
                <p className="mt-2">割る数を <InlineMath math="n" /> にした量 <InlineMath math="\hat{\sigma}^2" /> と区別するが、どちらも<b>標本分散</b>と呼ばれることがある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (小さなデータ)">
                <p>データ <InlineMath math="2, 4, 4, 6" /> では、標本平均は <InlineMath math="4" /> である。ずれの2乗の和は <InlineMath math="4 + 0 + 0 + 4 = 8" /> だから、<InlineMath math="S^2 = 8/3" />、<InlineMath math="\hat{\sigma}^2 = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ずれを測る基準点を平均値にとることには、理由があります。任意の点を基準にした2乗和と比べる恒等式を示します。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (平方和の分解)">
                <p>任意の実数 <InlineMath math="a" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sum_{i=1}^n (X_i - a)^2 &= \sum_{i=1}^n (X_i - \bar{X})^2 \\ &\quad + n (\bar{X} - a)^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_i - a = (X_i - \bar{X}) + (\bar{X} - a)" /> の両辺を2乗して和をとる。交差する項は <InlineMath math="\displaystyle \sum (X_i - \bar{X})" /> の定数倍で、この和は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右辺の第2項は負にならないので、2乗和は基準点が平均値のとき最小です。この恒等式は、分散の推定量の平均を計算するときにも役立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均と分散</h2>

            <p className="leading-relaxed">母集団の平均を <InlineMath math="\mu" />、分散を <InlineMath math="\sigma^2" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (標本平均と不偏分散の平均)">
                <p><InlineMath math="\sigma^2" /> が有限のとき、次が成り立つ。</p>
                <BlockMath math="E \bar{X} = \mu, \quad V(\bar{X}) = \frac{\sigma^2}{n}" />
                <p className="mt-2">さらに <InlineMath math="n \geq 2" /> ならば次が成り立つ。</p>
                <BlockMath math="E S^2 = \sigma^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>平均は期待値の線形性から従う。独立な和の分散は分散の和だから、<InlineMath math="V(\bar{X}) = n \sigma^2 / n^2" /> である。平方和の分解で <InlineMath math="a = \mu" /> とし、期待値をとると次を得る。</p>
                <BlockMath math="n \sigma^2 = E \sum_{i=1}^n (X_i - \bar{X})^2 + \sigma^2" />
                <p className="mt-2">右辺の第1項は <InlineMath math="(n - 1) E S^2" /> だから、<InlineMath math="E S^2 = \sigma^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n - 1" /> で割る理由がここに現れています。平均値は各データに合わせて決めた点なので、平均値の周りのずれは母平均の周りのずれより小さめになります。その不足分がちょうど <InlineMath math="\sigma^2" /> の1個分です。</p>

            <p className="leading-relaxed">標準偏差で見ると、標本平均の散らばりは <InlineMath math="\sigma / \sqrt{n}" /> です。精度を10倍にするには、標本を100倍にする必要があります。下の図は、正規母集団の場合に標本平均の密度が集中していく様子です。</p>

            <Figure label="Figure 1.2-1" caption={<>母集団が標準正規分布のときの標本平均の密度（大きさ 1、4、16）</>}>
                <Fig420b />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大標本での挙動</h2>

            <p className="leading-relaxed">標本が大きいとき、2つの量は母集団の値に近づきます。さらに、誤差の分布の形も分かります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (標本平均と不偏分散の一致性)">
                <p><InlineMath math="\sigma^2" /> が有限ならば、<InlineMath math="n \to \infty" /> で確率 <InlineMath math="1" /> で次が成り立つ。</p>
                <BlockMath math="\bar{X} \to \mu, \quad S^2 \to \sigma^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1の収束は強大数の法則（3-7 確率論I の Theorem 8.3-2）である。第2の収束を示す。平方和の分解より、次が成り立つ。</p>
                <BlockMath math="\hat{\sigma}^2 = \frac{1}{n} \sum_{i=1}^n (X_i - \mu)^2 - (\bar{X} - \mu)^2" />
                <p className="mt-2">第1項は同じ定理により <InlineMath math="\sigma^2" /> に、第2項は <InlineMath math="0" /> に収束する。<InlineMath math="S^2 = n \hat{\sigma}^2 / (n-1)" /> だから、<InlineMath math="S^2 \to \sigma^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、誤差の分布の形を調べます。母分散は未知なので、推定値で置きかえた量を考える必要があります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-3 (スチューデント化した平均の漸近正規性)">
                <p><InlineMath math="0 < \sigma^2 < \infty" /> とする。次の量は標準正規分布に分布収束する。</p>
                <BlockMath math="T_n = \frac{\sqrt{n} \, (\bar{X} - \mu)}{S}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>中心極限定理（3-7 確率論I の Theorem 9.1-1）より、<InlineMath math="\sqrt{n} (\bar{X} - \mu) / \sigma" /> は標準正規分布に分布収束する。一致性と連続写像定理より <InlineMath math="\sigma / S" /> は <InlineMath math="1" /> に確率収束する。<InlineMath math="T_n" /> はこの2つの積だから、スルツキーの定理より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分母の <InlineMath math="S" /> はデータから計算できるので、<InlineMath math="T_n" /> の中で未知の量は <InlineMath math="\mu" /> だけです。このことが、第5章の区間推定と第6章の検定の出発点になります。</p>

            <ContentBox type="example" title="Example 1.2-2 (比率の場合)">
                <p>ベルヌーイ分布では <InlineMath math="\mu = p" />、<InlineMath math="\sigma^2 = p(1-p)" /> で、<InlineMath math="\bar{X}" /> は成功の割合である。<InlineMath math="p = 0.5" />、<InlineMath math="n = 400" /> ならば標準偏差は <InlineMath math="0.5/20 = 0.025" /> だから、割合はおよそ <InlineMath math="95" /> パーセントの確率で <InlineMath math="0.45" /> と <InlineMath math="0.55" /> の間に入る。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの議論は、分散が有限であることに頼っていました。この仮定が破れる例を挙げます。</p>

            <ContentBox type="remark" title="分散が存在しない場合">
                <p>母集団がコーシー分布のときは、平均が定まりません。このとき標本平均は、大きさ <InlineMath math="n" /> によらず元と同じコーシー分布に従います。データを増やしても精度は上がりません。このような裾の重い分布では、次の節以降で扱う順序統計量を使う中央値などが役立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">平均と分散の情報だけでは、有限の大きさの標本について確率を正確に計算できません。次の節では、母集団が正規分布の場合に、正確な分布を求めます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不偏分散は <InlineMath math="n-1" /> で割り、その平均は母分散に等しい。</li>
                    <li>標本平均の分散は母分散の <InlineMath math="n" /> 分の <InlineMath math="1" /> である。</li>
                    <li>標本が大きいと、平均と分散は母集団の値に収束し、標準化した平均は正規分布に近づく。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
