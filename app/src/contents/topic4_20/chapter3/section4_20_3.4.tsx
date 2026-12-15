import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420n } from '../figures/Figures';

export default function MomentEstimators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">尤度の最大化は、計算が難しいことがあります。分布の式が複雑だったり、方程式を解く数値計算が必要だったりするからです。これに対して、平均や分散は簡単に計算できます。母集団のモーメントがパラメータで表せるなら、標本のモーメントに合わせてパラメータを解けば、推定量が得られます。</p>

            <p className="leading-relaxed">この方法は19世紀の末にカール・ピアソンが体系化しました。現在でも、出発値を作る目的や、手早く見当をつけるためによく使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モーメント法</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (モーメント推定量)">
                <p>母集団の <InlineMath math="j" /> 次モーメントを <InlineMath math="m_j(\theta) = E_\theta X^j" />、標本モーメントを <InlineMath math="\displaystyle \hat{m}_j = \sum X_i^j / n" /> とする。<InlineMath math="\theta \in \mathbb{R}^k" /> のとき、次の方程式の解 <InlineMath math="\hat{\theta}" /> を<b>モーメント推定量</b>という。</p>
                <BlockMath math="m_j(\hat{\theta}) = \hat{m}_j \quad (j = 1, \dots, k)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (ガンマ分布)">
                <p><InlineMath math="\mathrm{Ga}(a, \lambda)" /> の平均は <InlineMath math="a/\lambda" />、分散は <InlineMath math="a/\lambda^2" /> である。標本平均を <InlineMath math="m" />、分母が <InlineMath math="n" /> の標本分散を <InlineMath math="v" /> とすると、次を得る。</p>
                <BlockMath math="\hat{a} = \frac{m^2}{v}, \quad \hat{\lambda} = \frac{m}{v}" />
            </ContentBox>

            <p className="leading-relaxed">最尤推定では、ガンマ分布の形のパラメータを求めるのに特殊関数を含む方程式を解く必要があります。モーメント法は、四則演算だけで答えが出ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大標本の性質</h2>

            <ContentBox type="theorem" title="Theorem 3.4-1 (モーメント推定量の漸近正規性)">
                <p><InlineMath math="\theta = H(m_1, \dots, m_k)" /> と表され、<InlineMath math="H" /> は真のモーメントの点で微分可能で、<InlineMath math="E |X|^{2k} < \infty" /> とする。<InlineMath math="Y = (X, \dots, X^k)^\top" /> の共分散行列を <InlineMath math="\Sigma" />、<InlineMath math="H" /> のヤコビ行列を <InlineMath math="J" /> とすると、<InlineMath math="\hat{\theta}" /> は一致性をもち、次が成り立つ。</p>
                <BlockMath math="\sqrt{n} \, (\hat{\theta} - \theta) \to N(0, J \Sigma J^\top)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{m}" /> は <InlineMath math="Y" /> の標本平均である。大数の法則と <InlineMath math="H" /> の連続性より一致性が従う。多次元の中心極限定理より <InlineMath math="\sqrt{n} (\hat{m} - m)" /> は <InlineMath math="N(0, \Sigma)" /> に分布収束する。デルタ法を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一様分布の端点では、モーメント法と最尤法の差がはっきり現れます。</p>

            <ContentBox type="example" title="Example 3.4-2 (一様分布の2つの推定量)">
                <p>区間 <InlineMath math="(0, \theta)" /> の一様分布では、平均は <InlineMath math="\theta/2" /> だから <InlineMath math="\hat{\theta} = 2 \bar{X}" /> で、分散は <InlineMath math="\theta^2 / (3n)" /> である。最尤推定量の最大値は誤差が <InlineMath math="1/n" /> の大きさで、モーメント法より格段に速く収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの漸近正規推定量を比べるには、分散の比を使います。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (漸近相対効率)">
                <p>2つの推定量が漸近分散 <InlineMath math="v_1(\theta), v_2(\theta)" /> をもつ漸近正規推定量であるとき、比 <InlineMath math="v_2(\theta) / v_1(\theta)" /> を、第1の推定量の第2に対する<b>漸近相対効率</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (正規分布の中央値)">
                <p>正規母集団で、標本平均の漸近分散は <InlineMath math="\sigma^2" />、標本中央値の漸近分散は <InlineMath math="\pi \sigma^2 / 2" /> である。中央値の平均値に対する効率は <InlineMath math="2/\pi" />（約 <InlineMath math="0.64" />）で、同じ精度には約 <InlineMath math="1.57" /> 倍の標本が必要になる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、2つの推定量の分布を、同じ大きさの標本で比べたものです。</p>

            <Figure label="Figure 3.4-1" caption={<>正規母集団の大きさ 25 の標本での平均値と中央値の漸近分布</>}>
                <Fig420n />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般化モーメント法</h2>

            <p className="leading-relaxed">モーメントは、べき乗の期待値に限る必要はありません。関数 <InlineMath math="g" /> を選んで <InlineMath math="E_\theta g(X) = 0" /> となる方程式を作り、標本の平均に置きかえて解いても同じ議論が使えます。最尤推定の尤度方程式も、スコアを <InlineMath math="g" /> に選んだ場合とみなせます。この見方で、多くの推定量を一度に扱えます。</p>

            <ContentBox type="remark" title="モーメント法の弱点">
                <p>方程式の解がパラメータの範囲の外に出ることがあります。分散の推定値が負になる例が典型です。また、コーシー分布のようにモーメントが存在しない族では使えません。高次のモーメントは外れ値の影響が大きく、推定が不安定になることもあります。</p>
            </ContentBox>

            <p className="leading-relaxed">モーメント推定量は、最尤推定の数値計算の出発値としても役立ちます。一致性と漸近正規性をもつ値から出発してニュートン法を1回行うと、適切な条件のもとで、最尤推定量と同じ漸近分散をもつ推定量が得られることが知られています。</p>

            <p className="leading-relaxed">次の節では、観測できない変数があるモデルで尤度を最大化する方法を扱います。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モーメント法は、母集団と標本のモーメントを一致させて解く方法である。</li>
                    <li>モーメント推定量は、大数の法則とデルタ法により一致性と漸近正規性をもつ。</li>
                    <li>推定量の良さは、漸近分散の比（漸近相対効率）で比べられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
