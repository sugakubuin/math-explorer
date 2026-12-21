import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ErrorLocatorAndNewtonIdentities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">BCH 符号の復号は、受信語から、誤りの位置と値を取り出す作業です。§5.3 で、符号が <InlineMath math="t" /> 個の誤りを訂正できることは分かりましたが、実際にそれらを見つける方法は、まだ示していません。可能なすべての誤りのパターンを試すと、計算量が <InlineMath math="n" /> の冪になってしまいます。</p>

            <p className="leading-relaxed">この節では、拡大体の元として計算したシンドロームが、誤りの位置と値の冪和で書けることを示します。次に、誤りの位置を根にもつ誤り位置多項式を導入し、シンドロームがその係数に関する線形漸化式を満たすことを示します。この漸化式から、誤り位置多項式を、連立 1 次方程式を解いて求めるピーターソンの方法が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シンドロームと誤り位置多項式</h2>

            <p className="leading-relaxed">以下、<InlineMath math="C" /> を、根 <InlineMath math="\alpha, \alpha^2, \ldots, \alpha^{2t}" /> を含む、長さ <InlineMath math="n" /> の巡回符号（たとえば <InlineMath math="\delta = 2t + 1" /> の狭義の BCH 符号）とします。符号語 <InlineMath math="c" /> に誤り <InlineMath math="e" /> が加わった受信語 <InlineMath math="y = c + e" /> を考えます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (誤りの位置と値、シンドローム)">
                <p>誤りベクトル <InlineMath math="e" /> の非零の位置を <InlineMath math="i_1, \ldots, i_v" />（<InlineMath math="v \le t" />）とする。</p>
                <p>(1) <InlineMath math="X_j = \alpha^{i_j}" /> を<b>誤り位置</b>という。</p>
                <p>(2) <InlineMath math="Y_j = e_{i_j} \ne 0" /> を<b>誤り値</b>という。</p>
                <p>(3) 次の <InlineMath math="S_l" /> を、受信語 <InlineMath math="y" /> の<b>シンドローム</b>という。</p>
                <BlockMath math="S_l = y(\alpha^l) \qquad (1 \le l \le 2t)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 ([15, 7, 5] 符号の 2 重誤り)">
                <p>2 元 <InlineMath math="[15, 7, 5]" /> の BCH 符号（<InlineMath math="t = 2" />）で、位置 3 と 10 に誤りがあるとする。<InlineMath math="X_1 = \alpha^3" />、<InlineMath math="X_2 = \alpha^{10}" />、<InlineMath math="Y_1 = Y_2 = 1" /> である。Example 5.1-2 の表を使うと、シンドロームは次のように計算できる。</p>
                <BlockMath math="\begin{aligned} S_1 &= \alpha^3 + \alpha^{10} = \alpha^{12}, & S_2 &= \alpha^6 + \alpha^{20} = \alpha^6 + \alpha^5 = \alpha^9, \\ S_3 &= \alpha^9 + \alpha^{30} = \alpha^9 + 1 = \alpha^7, & S_4 &= \alpha^{12} + \alpha^{40} = \alpha^{12} + \alpha^{10} = \alpha^3 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">この例のシンドロームは、<InlineMath math="X_j" /> の冪の和になっています。これは偶然ではなく、一般に成り立つ性質です。しかも、符号語 <InlineMath math="c" /> には、まったく依存しません。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (シンドロームの表示)">
                <p>シンドロームは、次のように書ける。特に、符号語 <InlineMath math="c" /> によらず、誤りだけで決まる。</p>
                <BlockMath math="S_l = \sum_{j=1}^{v} Y_j X_j^{\,l} \qquad (1 \le l \le 2t)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = c + e" /> なので、<InlineMath math="y(\alpha^l) = c(\alpha^l) + e(\alpha^l)" /> である。<InlineMath math="1 \le l \le 2t" /> は <InlineMath math="C" /> の根なので、<InlineMath math="c(\alpha^l) = 0" /> で、<InlineMath math="\displaystyle S_l = e(\alpha^l) = \sum_j Y_j (\alpha^{i_j})^l = \sum_j Y_j X_j^{\,l}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、誤りの位置 <InlineMath math="X_j" /> を、根として含む多項式を定めます。その逆数が根になるように作るのが、後の計算に都合がよい形です。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (誤り位置多項式)">
                <p>誤り位置 <InlineMath math="X_1, \ldots, X_v" /> に対し、次の多項式を<b>誤り位置多項式</b>という。</p>
                <BlockMath math="\sigma(x) = \prod_{j=1}^{v} (1 - X_j x) = 1 + \sigma_1 x + \cdots + \sigma_v x^v" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (誤り位置多項式の展開)">
                <p>Example 5.4-1 の誤りに対し、次のとおりである。</p>
                <BlockMath math="\begin{aligned} \sigma(x) &= (1 + \alpha^3 x)(1 + \alpha^{10} x) \\ &= 1 + (\alpha^3 + \alpha^{10})\,x + \alpha^{13} x^2 \\ &= 1 + \alpha^{12} x + \alpha^{13} x^2 \end{aligned}" />
                <p>根は <InlineMath math="x = \alpha^{-3} = \alpha^{12}" /> と <InlineMath math="x = \alpha^{-10} = \alpha^5" /> で、誤り位置 <InlineMath math="X_j" /> の逆数である。実際に、<InlineMath math="x = \alpha^{12}" /> で、<InlineMath math="1 + \alpha^{24} + \alpha^{37} = 1 + \alpha^9 + \alpha^7 = 0001 + 1010 + 1011 = 0" /> となる（ベクトルは、高次の係数を左に書いた表記）。</p>
            </ContentBox>

            <p className="leading-relaxed">シンドロームと <InlineMath math="\sigma" /> の係数の間には、線形漸化式が成り立ちます。これが、誤りの位置を求める計算の中心になります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (シンドロームの漸化式)">
                <p><InlineMath math="\sigma_0 = 1" /> として、<InlineMath math="v + 1 \le l \le 2t" /> に対し、次が成り立つ。</p>
                <BlockMath math="\sum_{i=0}^{v} \sigma_i\, S_{l-i} = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="j" /> について、<InlineMath math="\sigma(X_j^{-1}) = 0" /> である。両辺に <InlineMath math="Y_j X_j^{\,l}" /> をかけると、<InlineMath math="\displaystyle \sum_{i=0}^{v} \sigma_i Y_j X_j^{\,l-i} = 0" /> である。これを <InlineMath math="j = 1, \ldots, v" /> で足し合わせると、Proposition 5.4-1 により、</p>
                <BlockMath math="\sum_{i=0}^{v} \sigma_i \sum_{j=1}^{v} Y_j X_j^{\,l-i} = \sum_{i=0}^{v} \sigma_i S_{l-i} = 0" />
                <p>が得られる。ここで、<InlineMath math="l - i \ge l - v \ge 1" /> なので、すべての <InlineMath math="S_{l-i}" /> が定義されている。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-3 (漸化式の確認)">
                <p>Example 5.4-1 で、<InlineMath math="v = 2" />、<InlineMath math="\sigma_1 = \alpha^{12}" />、<InlineMath math="\sigma_2 = \alpha^{13}" /> である。</p>
                <p className="mt-2"><InlineMath math="l = 3" /> のとき、<InlineMath math="S_3 + \sigma_1 S_2 + \sigma_2 S_1 = \alpha^7 + \alpha^{21} + \alpha^{25} = \alpha^7 + \alpha^6 + \alpha^{10}" /> で、ベクトルは <InlineMath math="1011 + 1100 + 0111 = 0000" /> である。</p>
                <p className="mt-2"><InlineMath math="l = 4" /> のとき、<InlineMath math="S_4 + \sigma_1 S_3 + \sigma_2 S_2 = \alpha^3 + \alpha^{19} + \alpha^{22} = \alpha^3 + \alpha^4 + \alpha^7" /> で、ベクトルは <InlineMath math="1000 + 0011 + 1011 = 0000" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニュートンの恒等式とピーターソンの方法</h2>

            <p className="leading-relaxed">Theorem 5.4-1 の漸化式は、<InlineMath math="l \ge v + 1" /> でしか使えません。<InlineMath math="1 \le l \le v" /> の範囲の、シンドロームと係数の関係を与えるのが、ニュートンの恒等式です。ここでは、べき和 <InlineMath math="\displaystyle p_l = \sum_j X_j^l" /> を使って述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ニュートンの恒等式)">
                <p><InlineMath math="p_l = X_1^l + \cdots + X_v^l" /> とし、<InlineMath math="i > v" /> では <InlineMath math="\sigma_i = 0" /> とする。このとき、<InlineMath math="l \ge 1" /> に対し、次が成り立つ。</p>
                <BlockMath math="\sum_{i=0}^{l-1} \sigma_i\, p_{l-i} + l\, \sigma_l = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>形式的べき級数の環で、<InlineMath math="\displaystyle \sigma(x) = \prod_j (1 - X_j x)" /> の対数微分を計算する。</p>
                <BlockMath math="\begin{aligned} \frac{\sigma'(x)}{\sigma(x)} &= \sum_{j=1}^{v} \frac{-X_j}{1 - X_j x} \\ &= -\sum_{j=1}^{v} \sum_{l \ge 1} X_j^{\,l} x^{l-1} \\ &= -\sum_{l \ge 1} p_l\, x^{l-1} \end{aligned}" />
                <p>したがって、<InlineMath math="\displaystyle \sigma'(x) = -\sigma(x) \sum_{l \ge 1} p_l x^{l-1}" /> である。両辺の <InlineMath math="x^{l-1}" /> の係数を比べると、左辺は <InlineMath math="l \sigma_l" />、右辺は <InlineMath math="\displaystyle -\sum_{i=0}^{l-1} \sigma_i p_{l-i}" /> で、主張が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-4 (v = 2 のニュートンの恒等式)">
                <p><InlineMath math="v = 2" /> とする。<InlineMath math="l = 1" /> では <InlineMath math="p_1 + \sigma_1 = 0" /> で、<InlineMath math="\sigma_1 = -p_1" /> である。<InlineMath math="l = 2" /> では <InlineMath math="p_2 + \sigma_1 p_1 + 2\sigma_2 = 0" /> で、<InlineMath math="\sigma_2 = (p_1^2 - p_2)/2" /> である。標数が 2 でない体で、<InlineMath math="\sigma_2 = X_1 X_2" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">2 元の符号では、シンドロームの間に、さらに簡単な関係があります。偶数番のシンドロームは、奇数番のシンドロームから決まるので、独立に調べる量は半分で済みます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (2 元のシンドローム)">
                <p>2 元の符号では、<InlineMath math="S_{2l} = S_l^2" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>受信語 <InlineMath math="y" /> の係数は <InlineMath math="\mathbb{F}_2" /> の元なので、標数 2 でフロベニウス写像が環の準同型であることから、<InlineMath math="S_l^2 = y(\alpha^l)^2 = y\bigl((\alpha^l)^2\bigr) = y(\alpha^{2l}) = S_{2l}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-5 ([15, 7, 5] 符号の S_2 と S_4)">
                <p>Example 5.4-1 で、<InlineMath math="S_1 = \alpha^{12}" /> から <InlineMath math="S_2 = S_1^2 = \alpha^{24} = \alpha^9" /> で、<InlineMath math="S_4 = S_2^2 = \alpha^{18} = \alpha^3" /> である。いずれも、直接計算した値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">誤りの個数 <InlineMath math="v" /> が、事前に分からなくても、シンドロームから作った行列の正則性で、<InlineMath math="v" /> を判定できます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (ピーターソンの方法)">
                <p><InlineMath math="v \le t" /> 個の誤りがあるとき、<InlineMath math="\mu \le t" /> に対し、ハンケル行列を次のように定める。</p>
                <BlockMath math="M_\mu = (S_{i+j-1})_{1 \le i, j \le \mu}" />
                <p><InlineMath math="M_\mu" /> は、<InlineMath math="\mu = v" /> で正則で、<InlineMath math="v < \mu \le t" /> では特異である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.4-1 により、<InlineMath math="\displaystyle S_{i+j-1} = \sum_k Y_k X_k^{\,i+j-1}" /> である。<InlineMath math="A = (X_k^{\,i-1})_{1 \le i \le \mu,\, 1 \le k \le v}" />（<InlineMath math="\mu \times v" /> 行列）、<InlineMath math="D = \operatorname{diag}(Y_1 X_1, \ldots, Y_v X_v)" /> とおくと、次のように書ける。</p>
                <BlockMath math="M_\mu = A D A^{\top}" />
                <p><InlineMath math="\mu = v" /> のとき、<InlineMath math="A" /> は正方のヴァンデルモンド行列で、<InlineMath math="X_k" /> は相異なるので正則である（Lemma 5.3-1）。<InlineMath math="D" /> の対角成分は 0 でないので正則である。よって <InlineMath math="M_v" /> は正則である。</p>
                <p className="mt-2"><InlineMath math="\mu > v" /> のとき、<InlineMath math="A" /> は <InlineMath math="v" /> 列しかなく、階数は高々 <InlineMath math="v" /> である。したがって、<InlineMath math="M_\mu" /> の階数は <InlineMath math="v < \mu" /> で、特異である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、<InlineMath math="\mu = t, t-1, \ldots" /> と順に、<InlineMath math="M_\mu" /> が正則かどうかを調べると、最初に正則になった <InlineMath math="\mu" /> が、誤りの個数 <InlineMath math="v" /> です。そのあと、漸化式を連立方程式として解けば、<InlineMath math="\sigma" /> の係数が得られます。2 重誤りの 2 元の場合を、具体的に計算してみます。</p>

            <ContentBox type="example" title="Example 5.4-6 (2 元 2 重誤りの誤り位置多項式)">
                <p>2 元で <InlineMath math="v = 2" /> のとき、<InlineMath math="Y_j = 1" /> で、<InlineMath math="p_1 = S_1" /> である。Example 5.4-4 により <InlineMath math="\sigma_1 = S_1" /> である。Theorem 5.4-1 の <InlineMath math="l = 3" /> の式 <InlineMath math="S_3 + \sigma_1 S_2 + \sigma_2 S_1 = 0" /> に、<InlineMath math="S_2 = S_1^2" /> を代入すると、</p>
                <BlockMath math="\sigma_2 = \frac{S_3 + S_1^3}{S_1}" />
                <p>が得られる。Example 5.4-1 では、<InlineMath math="S_1^3 = \alpha^{36} = \alpha^6" /> で、<InlineMath math="S_3 + S_1^3 = \alpha^7 + \alpha^6 = \alpha^{10}" /> である。よって <InlineMath math="\sigma_2 = \alpha^{10}/\alpha^{12} = \alpha^{13}" /> で、Example 5.4-2 の値に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="ピーターソンの方法の限界">
                <p>ピーターソンの方法は、<InlineMath math="v" /> 個の未知数の連立方程式を解くので、誤りの個数が増えると、計算量が <InlineMath math="v^3" /> のオーダーで増えます。<InlineMath math="t" /> が小さいときは簡単ですが、<InlineMath math="t" /> が大きい符号には向きません。</p>
                <p>次の節のバーレカンプ＝マッシーのアルゴリズムは、シンドロームを 1 つずつ処理して、<InlineMath math="v^2" /> のオーダーで <InlineMath math="\sigma" /> を求める方法です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、シンドロームを、誤りの位置と値の冪和で表し、誤り位置多項式が満たす漸化式を導きました。次の節では、この漸化式を、最短のシフトレジスタを求める問題としてとらえ直します。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle S_l = \sum_j Y_j X_j^{\,l}" /> で、符号語によらない（Proposition 5.4-1）。</li>
                    <li>誤り位置多項式 <InlineMath math="\sigma(x) = \prod (1 - X_j x)" /> の係数は、<InlineMath math="l \ge v + 1" /> で漸化式を満たす（Theorem 5.4-1）。</li>
                    <li>ニュートンの恒等式は、<InlineMath math="1 \le l \le v" /> で係数とべき和を結ぶ（Theorem 5.4-2）。2 元では <InlineMath math="S_{2l} = S_l^2" /> である（Proposition 5.4-2）。</li>
                    <li>ハンケル行列 <InlineMath math="M_\mu" /> の正則性から、誤りの個数 <InlineMath math="v" /> が分かる（Theorem 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
