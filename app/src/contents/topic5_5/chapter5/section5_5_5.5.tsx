import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KPZAndPhi4Applications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでに準備した道具を、2 つの代表的な方程式に応用します。KPZ 方程式は、ハイラーとグビネッリらにより、正則構造とパラコントロールド分布で、初めて、方程式そのものの意味での解が構成されました。3 次元の <InlineMath math="\Phi^4" /> 方程式は、ハイラーの正則構造の最初の大きな応用で、その後、パラコントロールド分布でも解かれました。</p>

            <p className="leading-relaxed">結論は、ノイズを平滑化した近似方程式に、適切な発散する定数を加えると、近似の極限が存在して、平滑化の仕方によらない、というものです。この節では、その主張と、ウィック積による、定数の発散の起源を、具体的な計算で確かめます。証明の本体は概略にとどめます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウィック積と定数の発散</h2>

            <p className="leading-relaxed">繰り込みの出発点は、ウィック積です。ガウス変数の冪から、平均を引いて直交化したものは、エルミート多項式で書けます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (ウィック冪の期待値と分散)">
                <p><InlineMath math="Z" /> が平均 <InlineMath math="0" />、分散 <InlineMath math="c" /> のガウス確率変数のとき、<InlineMath math=":Z^2: = Z^2 - c" />、<InlineMath math=":Z^3: = Z^3 - 3cZ" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E[:Z^2:] = 0, \\ &E\bigl[(:Z^2:)^2\bigr] = 2c^2, \\ &E\bigl[(:Z^3:)^2\bigr] = 6c^3 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ガウス変数のモーメントは、<InlineMath math="E[Z^2] = c" />、<InlineMath math="E[Z^4] = 3c^2" />、<InlineMath math="E[Z^6] = 15c^3" /> である。第 1 式は、<InlineMath math="E[Z^2 - c] = 0" /> から従う。第 2 式は、<InlineMath math="E[(Z^2 - c)^2] = E[Z^4] - 2cE[Z^2] + c^2 = 3c^2 - 2c^2 + c^2 = 2c^2" /> である。第 3 式は、<InlineMath math="E[(Z^3 - 3cZ)^2] = E[Z^6] - 6cE[Z^4] + 9c^2E[Z^2] = 15c^3 - 18c^3 + 9c^3 = 6c^3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 5.5-1 は一般的な主張なので、具体例で感触をつかみます。「ウィック冪の分散の数値」を見ます。</p>

            <ContentBox type="example" title="Example 5.5-1 (ウィック冪の分散の数値)">
                <p><InlineMath math="c = 1" /> のとき、<InlineMath math="E[(:Z^2:)^2] = 2" />、<InlineMath math="E[(:Z^3:)^2] = 6" /> である。Example 5.1-6 の <InlineMath math="N = 20" /> での分散 <InlineMath math="c_{20} = 1.5385" /> では、<InlineMath math="2c^2 \approx 4.734" />、<InlineMath math="6c^3 \approx 21.85" /> である。<InlineMath math=":Z^k:" /> の分散は <InlineMath math="k!\,c^k" /> の形で、<InlineMath math="c = c_N" /> が <InlineMath math="\ln N" /> で発散するので、そのままでは、<InlineMath math="N \to \infty" /> で発散する。各点での分散 <InlineMath math="2c_N^2" /> は発散するが、テスト関数で積分した量の分散は、相関 <InlineMath math="E[:Z^2:(x)\,:Z^2:(y)] = 2G(x - y)^2" />（<InlineMath math="G" /> は共分散で、<InlineMath math="G(x) \sim -\frac{1}{2\pi}\ln|x|" />）が可積分であるため、有限にとどまる。分布としての極限が存在するのは、このためである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">KPZ 方程式</h2>

            <p className="leading-relaxed">KPZ 方程式は、確率的な成長の模型です。次の形に、近似方程式を書きます。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (繰り込まれた KPZ 方程式)">
                <p><InlineMath math="\xi_\epsilon" /> を、時空白色雑音 <InlineMath math="\xi" /> を空間方向に平滑化した雑音（空間のフーリエ変数を <InlineMath math="|k| \le 1/\epsilon" /> に切断したもの）とする。定数 <InlineMath math="C_\epsilon" /> を、次の方程式の<b>繰り込み定数</b>という。</p>
                <BlockMath math="\partial_th_\epsilon = \partial_x^2h_\epsilon + (\partial_xh_\epsilon)^2 - C_\epsilon + \xi_\epsilon" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 (繰り込み定数の大きさ)">
                <p><InlineMath math="\mathbb{T} = [0, 2\pi)" /> で、<InlineMath math="Z_N = (\partial_t - \partial_x^2)^{-1}\xi_N" />（周波数 <InlineMath math="|k| \le N" /> に切断）とする。基底 <InlineMath math="e_k = e^{ikx}/\sqrt{2\pi}" /> について、モード <InlineMath math="k \ne 0" /> の定常分散は <InlineMath math="\dfrac{1}{2k^2}" /> なので、<InlineMath math="(\partial_xZ_N)^2" /> の期待値は、<InlineMath math="\displaystyle \dfrac{1}{2\pi}\displaystyle\sum_{0 < |k| \le N}k^2\cdot\frac{1}{2k^2} = \dfrac{N}{2\pi}" /> である。<InlineMath math="N = 10,\ 100,\ 1000" /> のとき、<InlineMath math="1.5915,\ 15.915,\ 159.15" /> で、切断の周波数に比例して発散する。この発散を引くのが、<InlineMath math="C_\epsilon" />（<InlineMath math="\epsilon = 1/N" />）の役割である。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた事実は、一般にも成り立ちます。Theorem 5.5-1（KPZ 方程式の解の構成）として述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (KPZ 方程式の解の構成)">
                <p>適切な定数 <InlineMath math="C_\epsilon" />（<InlineMath math="\epsilon \to 0" /> で <InlineMath math="c/\epsilon" /> の形に発散する）について、繰り込まれた方程式の解 <InlineMath math="h_\epsilon" /> は、<InlineMath math="\epsilon \to 0" /> で、ある過程 <InlineMath math="h" /> に、確率収束する。極限 <InlineMath math="h" /> は、平滑化の仕方によらず、任意の <InlineMath math="\delta > 0" /> について、<InlineMath math="C^{1/2 - \delta}" /> に値をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="h = Z + w" /> とおき、<InlineMath math="Z" /> を線型方程式 <InlineMath math="(\partial_t - \partial_x^2)Z = \xi" /> の解とすると、<InlineMath math="Z \in C^{1/2 - \delta}" /> で、<InlineMath math="(\partial_xZ)^2" /> の積が定義できない（Example 5.1-4）。Theorem 5.3-2（または正則構造のモデル）のデータとして、<InlineMath math="(\partial_xZ_\epsilon)^2 - C_\epsilon" />、および、より高次の木（<InlineMath math="\partial_xZ\cdot\partial_x\mathcal{I}(\ldots)" /> の形）の期待値を引いた量が、<InlineMath math="\epsilon \to 0" /> で、確率の意味で収束することを、ガウス確率変数のモーメント評価で示す（これが確率論の部分）。解析の部分は、<InlineMath math="w" /> の方程式を、再構成定理（Theorem 5.4-1）または Theorem 5.3-2 により、不動点問題として解くことで、<InlineMath math="C^{1/2 - \delta}" /> の解が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.5-1 の主張が実際にどう働くかを、「コール＝ホップ変換」で確かめます。</p>

            <ContentBox type="example" title="Example 5.5-3 (コール＝ホップ変換)">
                <p><InlineMath math="h_\epsilon" /> が <InlineMath math="\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi" /> を満たすとき、<InlineMath math="Z = e^h" /> は、<InlineMath math="\partial_tZ = Z\partial_th = Z(\partial_x^2h + (\partial_xh)^2 + \xi)" /> と、<InlineMath math="\partial_x^2Z = Z(\partial_x^2h + (\partial_xh)^2)" /> から、線型方程式 <InlineMath math="\partial_tZ = \partial_x^2Z + Z\xi" /> を満たす。<InlineMath math="-C_\epsilon" /> がある場合は、<InlineMath math="\partial_tZ_\epsilon = \partial_x^2Z_\epsilon - C_\epsilon Z_\epsilon + Z_\epsilon\xi_\epsilon" /> となり、<InlineMath math="-C_\epsilon Z_\epsilon" /> は、確率微分方程式の、伊藤とストラトノビッチの補正項にあたる。この補正が、極限の方程式を、伊藤型の乗法的確率熱方程式にする。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\Phi^4" /> 方程式</h2>

            <p className="leading-relaxed"><InlineMath math="d = 3" /> の <InlineMath math="\Phi^4" /> 方程式は、<InlineMath math="d = 2" /> より、はるかに特異です。<InlineMath math="Z \in C^{-1/2 - \delta}" /> で、<InlineMath math=":Z^3:" /> は <InlineMath math="C^{-3/2 - \delta}" /> に属し、ダ・プラート＝デブシュの分解（<InlineMath math="u = Z + v" />）だけでは足りません。<InlineMath math="v" /> の方程式の右辺に、<InlineMath math="v^2Z" /> や <InlineMath math="v:Z^2:" /> が現れ、これらの積も定義できないので、<InlineMath math="v" /> 自身を、<InlineMath math="Z" /> にパラコントロールド（または正則構造の展開）として書きます。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.5-2 (<InlineMath math="d = 3" /> の <InlineMath math="\Phi^4" /> 方程式の解の構成)</span>}>
                <p><InlineMath math="d = 3" /> とする。適切な定数 <InlineMath math="C_\epsilon^{(1)}" />（<InlineMath math="\epsilon^{-1}" /> のオーダーで発散）と <InlineMath math="C_\epsilon^{(2)}" />（<InlineMath math="\ln\epsilon^{-1}" /> のオーダーで発散）が存在して、近似方程式</p>
                <BlockMath math="\partial_tu_\epsilon = \Delta u_\epsilon - u_\epsilon^3 + \bigl(3C_\epsilon^{(1)} - 9C_\epsilon^{(2)}\bigr)u_\epsilon + \xi_\epsilon" />
                <p>の解 <InlineMath math="u_\epsilon" /> は、局所時間で、<InlineMath math="\epsilon \to 0" /> のとき、<InlineMath math="C^{-1/2 - \delta}" /> に値をもつ過程 <InlineMath math="u" /> に確率収束する。極限は、平滑化の仕方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="u = Z + v" /> とおくと、<InlineMath math="v" /> の方程式の右辺には、<InlineMath math=":Z^3:" />（<InlineMath math="C^{-3/2 - \delta}" />）、<InlineMath math="3v:Z^2:" />（<InlineMath math=":Z^2:" /> は <InlineMath math="C^{-1 - \delta}" />）、<InlineMath math="3v^2Z" /> などが現れる。1 次近似は <InlineMath math="v \approx -\mathcal{I}(:Z^3:)" />（熱核による積分で、正則性が <InlineMath math="2" /> だけ上がる）で、<InlineMath math="C^{1/2 - \delta}" /> に属する。すると、積 <InlineMath math="v:Z^2:" /> の正則性の和は <InlineMath math="\dfrac{1}{2} - 1 < 0" /> で、定義できない。</p>
                <p>ここに現れる共鳴項 <InlineMath math="\mathcal{I}(:Z^3:) \circ :Z^2:" /> は、対数的に発散するので、定数 <InlineMath math="C^{(2)}_\epsilon" />（<InlineMath math="\ln\epsilon^{-1}" /> で発散）を引く。もう 1 つの定数 <InlineMath math="C^{(1)}_\epsilon" /> は、<InlineMath math="Z" /> の分散（ウィック定数）で、<InlineMath math="d = 3" /> では <InlineMath math="\epsilon^{-1}" /> で発散する。これらを引いたモデルが収束すること（確率論の部分）と、<InlineMath math="v" /> を、<InlineMath math="Z" /> にパラコントロールドな形（または正則構造の展開）で書いて、再構成定理により、不動点問題として解けること（解析の部分）から、結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.5-2 の証明を振り返り、結果の使い方について補足します。</p>

            <ContentBox type="remark" title="繰り込み定数の意味と、物理との対応">
                <p>繰り込み定数が、平滑化の仕方に依存するのに、極限の解は、平滑化によらないことが、理論の核心です。物理の言葉では、この定数は、「素の」結合定数（ラグランジアンに入れるパラメータ）が、切断のスケールに依存して変化する（繰り込み群の流れ）ことに対応します。<InlineMath math="d = 2" /> では、定数が <InlineMath math="\ln N" /> で発散する 1 つだけですが、<InlineMath math="d = 3" /> では、<InlineMath math="\epsilon^{-1}" /> と <InlineMath math="\ln\epsilon^{-1}" /> の 2 つの発散が現れ、より複雑になります。</p>
                <p>次の節では、これらの繰り込みを、体系的な手続きとして、BPHZ の名前で呼ばれる枠組みで整理します。</p>
            </ContentBox>

            <p className="leading-relaxed">「繰り込み定数の意味と、物理との対応」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ウィック冪 <InlineMath math=":Z^2: = Z^2 - c" />、<InlineMath math=":Z^3: = Z^3 - 3cZ" /> は、<InlineMath math="E[:Z^2:] = 0" />、<InlineMath math="E[(:Z^k:)^2] = k!\,c^k" /> を満たす（<InlineMath math="k = 2, 3" />）。</li>
                    <li>KPZ 方程式は、繰り込み定数 <InlineMath math="C_\epsilon \sim c/\epsilon" /> を加えた近似から、極限が存在する。コール＝ホップ変換で <InlineMath math="Z = e^h" /> が線型方程式を満たす。定数 <InlineMath math="N/(2\pi)" />（<InlineMath math="N = 10, 100, 1000" /> で <InlineMath math="1.59, 15.9, 159" />）は、切断の周波数に比例する。</li>
                    <li><InlineMath math="d = 3" /> の <InlineMath math="\Phi^4" /> 方程式は、2 つの定数（<InlineMath math="\epsilon^{-1}" /> と <InlineMath math="\ln\epsilon^{-1}" /> で発散）を加えた近似から、局所時間の解が構成される。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
