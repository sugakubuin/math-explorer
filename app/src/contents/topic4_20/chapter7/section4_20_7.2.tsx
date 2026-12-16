import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420ee } from '../figures/Figures';

export default function ChiSquareTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">サイコロが公正かどうか、ある遺伝の比が理論どおりか、性別と好みに関係があるか。これらのデータは、区分ごとの度数です。期待される度数と観測された度数の食い違いを、1つの数にまとめて判定します。</p>

            <p className="leading-relaxed">1900年にカール・ピアソンが導入した統計量は、差の2乗を期待度数で割って足し合わせます。なぜ期待度数で割るのか、なぜ自由度が区分の数より1つ少ないのかは、多次元の中心極限定理を使うと明快に理解できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">適合度の検定</h2>

            <p className="leading-relaxed">各観測が <InlineMath math="k" /> 個の区分の1つに確率 <InlineMath math="p_j > 0" /> で入るとし、区分 <InlineMath math="j" /> の度数を <InlineMath math="N_j" /> とします。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (ピアソンのカイ二乗統計量)">
                <p>次の量を<b>カイ二乗統計量</b>という。</p>
                <BlockMath math="X^2 = \sum_{j=1}^k \frac{(N_j - n p_j)^2}{n p_j}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (サイコロの検定)">
                <p><InlineMath math="60" /> 回振った度数が <InlineMath math="8, 12, 9, 11, 6, 14" /> とする。期待度数はすべて <InlineMath math="10" /> で、<InlineMath math="X^2 = 42/10 = 4.2" /> である。自由度 <InlineMath math="5" /> の上側5パーセント点は約 <InlineMath math="11.07" /> なので、公正という仮説は棄却されない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、この例の観測度数と期待度数です。</p>

            <Figure label="Figure 7.2-1" caption={<>サイコロの観測度数と期待度数（点線）</>}>
                <Fig420ee />
            </Figure>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ピアソンの定理)">
                <p>区分の確率が <InlineMath math="p" /> であるとき、<InlineMath math="X^2" /> は <InlineMath math="\chi^2_{k-1}" /> に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z_j = (N_j - n p_j)/\sqrt{n p_j}" /> とする。<InlineMath math="Z" /> は、各観測の指示ベクトルを標準化したものの和の <InlineMath math="1/\sqrt{n}" /> 倍である。共分散行列は、<InlineMath math="u = (\sqrt{p_1}, \dots, \sqrt{p_k})^\top" /> として <InlineMath math="I - u u^\top" /> になる。これは階数 <InlineMath math="k-1" /> の直交射影である。</p>
                <p className="mt-2">多次元の中心極限定理より、<InlineMath math="Z" /> は <InlineMath math="N(0, I - u u^\top)" /> に分布収束する。この分布は、<InlineMath math="N(0,I)" /> の変数を同じ射影で写した分布である。射影の分解の定理より、長さの2乗は <InlineMath math="\chi^2_{k-1}" /> に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">自由度が1つ減るのは、度数の合計が <InlineMath math="n" /> に固定されるという制約のためです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータを推定する場合</h2>

            <p className="leading-relaxed">期待度数に未知のパラメータがある場合は、推定してから統計量を作ります。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (推定を含む適合度検定)">
                <p>確率が <InlineMath math="p_j(\eta)" />（<InlineMath math="\eta \in \mathbb{R}^s" />）と表され、<InlineMath math="p_j" /> は <InlineMath math="C^2" /> 級で正、ヤコビ行列 <InlineMath math="J" /> の階数は <InlineMath math="s" /> とする。度数にもとづく最尤推定量 <InlineMath math="\hat{\eta}" /> が一致性をもつならば、<InlineMath math="p_j(\hat{\eta})" /> を使った <InlineMath math="X^2" /> は <InlineMath math="\chi^2_{k-1-s}" /> に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を <InlineMath math="p_j" /> の対角行列、<InlineMath math="A = D^{-1/2} J" /> とする。情報量は <InlineMath math="A^\top A" /> で、<InlineMath math="1" /> 個の観測のスコアの和は <InlineMath math="\sqrt{n} \, A^\top Z" /> に等しい。最尤推定量の漸近正規性の証明より、次が成り立つ。</p>
                <BlockMath math="\sqrt{n} (\hat{\eta} - \eta) = (A^\top A)^{-1} A^\top Z + o" />
                <p className="mt-2">ここで <InlineMath math="o" /> は <InlineMath math="0" /> に確率収束する。テイラー展開により、標準化した残差は次の形になる。</p>
                <BlockMath math="D^{-1/2} \frac{N - n p(\hat{\eta})}{\sqrt{n}} = (I - P_A) Z + o" />
                <p className="mt-2"><InlineMath math="P_A" /> は <InlineMath math="A" /> の列空間への直交射影である。<InlineMath math="\displaystyle \sum_j p_j = 1" /> を微分すると <InlineMath math="A^\top u = 0" /> だから、極限の分布は、<InlineMath math="u" /> と <InlineMath math="A" /> の列の張る空間の直交補空間への射影である。その階数は <InlineMath math="k-1-s" /> である。分母の推定値は確率収束するので、スルツキーの定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの分類の独立性は、この定理の重要な応用です。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (分割表の独立性の検定)">
                <p><InlineMath math="a \times b" /> の分割表で、期待度数を <InlineMath math="\hat{E}_{ij} = N_{i \cdot} N_{\cdot j} / n" /> とする。独立性が成り立つならば、次の統計量は <InlineMath math="\chi^2_{(a-1)(b-1)}" /> に分布収束する。</p>
                <BlockMath math="X^2 = \sum_{i,j} \frac{(N_{ij} - \hat{E}_{ij})^2}{\hat{E}_{ij}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>独立性のモデルは、行と列の周辺確率の合わせて <InlineMath math="(a-1) + (b-1)" /> 個のパラメータで表される。最尤推定量は周辺の割合である。自由度は <InlineMath math="ab - 1 - (a-1) - (b-1) = (a-1)(b-1)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系を使って、具体的な分割表を判定します。</p>

            <ContentBox type="example" title="Example 7.2-2 (2行2列の分割表)">
                <p>度数が第1行 <InlineMath math="30, 20" />、第2行 <InlineMath math="15, 35" /> とする。期待度数は第1行、第2行とも <InlineMath math="22.5, 27.5" /> である。<InlineMath math="X^2" /> は約 <InlineMath math="9.09" /> で、自由度 <InlineMath math="1" /> の上側5パーセント点 <InlineMath math="3.84" /> を超えるので、独立性は棄却される。</p>
            </ContentBox>

            <p className="leading-relaxed">期待度数が小さい区分があると、カイ二乗近似は悪くなります。<InlineMath math="2 \times 2" /> 表では、周辺の合計を固定すると分布が正確に分かります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (フィッシャーの正確検定の基礎)">
                <p>独立性が成り立つとき、行と列の合計を <InlineMath math="N_{1 \cdot} = r" />、<InlineMath math="N_{\cdot 1} = c" /> に固定した条件のもとで、<InlineMath math="N_{11}" /> は次の超幾何分布に従う。</p>
                <BlockMath math="P(N_{11} = x) = \frac{\binom{r}{x} \binom{n-r}{c-x}}{\binom{n}{c}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行の分類を固定すると、独立性のもとで列の分類は独立で、同じ確率をもつ。列の合計が <InlineMath math="c" /> という条件のもとでは、<InlineMath math="c" /> 個の位置の選び方はすべて同じ確率である。そのうち第1行から <InlineMath math="x" /> 個を選ぶ場合を数える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件付き分布はパラメータによらないので、水準を正確に守る検定が作れます。</p>

            <ContentBox type="remark" title="尤度比統計量との関係">
                <p>度数データの尤度比検定の統計量は、観測度数と期待度数の比の対数に観測度数を掛けて和をとり、2倍したものです。ピアソンの統計量との差は、仮説のもとで <InlineMath math="0" /> に確率収束します。</p>
            </ContentBox>

            <p className="leading-relaxed">カイ二乗検定はずれがあることを示しますが、どの区分がどちらにずれたかは示しません。棄却した後は、区分ごとの標準化した残差を調べます。また、度数の合計が非常に大きいと小さなずれも検出されるので、割合の差そのものを併せて示すのが有益です。</p>

            <p className="leading-relaxed">次の節では、3つ以上の群の平均を比べます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カイ二乗統計量は、自由度が区分の数から1と推定した個数を引いた数のカイ二乗分布に近づく。</li>
                    <li>分割表の独立性の検定は、この定理の特別な場合である。</li>
                    <li>度数が小さいときは、条件付きの正確な分布を使う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
