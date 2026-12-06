import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerLagrangeDerivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                停留関数の条件 <InlineMath math="\delta J[u; \eta] = 0" /> は、無限個の変分方向 <InlineMath math="\eta" /> についての条件なので、このままでは使いにくい形です。この節では、部分積分と「変分法の基本補題」を使って、この条件を <InlineMath math="u" /> についての 1 本の微分方程式に書き換えます。これがオイラー＝ラグランジュ方程式で、変分法で最も基本的な道具です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分法の基本補題</h2>

            <p className="leading-relaxed">
                連続関数 <InlineMath math="g" /> について、どの <InlineMath math="\eta" /> を掛けて積分しても 0 になるなら、<InlineMath math="g" /> そのものが 0 のはずです。<InlineMath math="\eta" /> を一点の近くだけで正になるようにとれば、<InlineMath math="g" /> のその点での符号が取り出せるからです。
            </p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (変分法の基本補題)">
                <p><InlineMath math="k \ge 0" /> を整数とし、<InlineMath math="g \in C[a, b]" /> とする。<InlineMath math="a < x_1 < x_2 < b" /> を満たす任意の区間 <InlineMath math="[x_1, x_2]" /> の外で 0 となる任意の <InlineMath math="C^k" /> 級関数 <InlineMath math="\eta" /> に対して</p>
                <BlockMath math="\int_a^b g(x)\eta(x)\,dx = 0" />
                <p>が成り立つならば、<InlineMath math="[a, b]" /> 上で <InlineMath math="g \equiv 0" /> である。特に、すべての <InlineMath math="\eta \in C^2_0[a, b]" /> について積分が 0 なら <InlineMath math="g \equiv 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="x_0 \in (a, b)" /> で <InlineMath math="g(x_0) > 0" /> と仮定する。<InlineMath math="g" /> は連続なので、<InlineMath math="a < x_1 < x_0 < x_2 < b" /> を満たす区間 <InlineMath math="[x_1, x_2]" /> で <InlineMath math="g > 0" /> となる。</p>
                <BlockMath math="\eta(x) = \begin{cases} (x - x_1)^{k+1}(x_2 - x)^{k+1} & (x_1 \le x \le x_2) \\ 0 & (\text{それ以外}) \end{cases}" />
                <p>とおく。<InlineMath math="x = x_1" /> で多項式部分は <InlineMath math="k" /> 階まで導関数が 0 なので（<InlineMath math="x_2" /> でも同様）、<InlineMath math="\eta" /> は <InlineMath math="C^k" /> 級で、<InlineMath math="[x_1, x_2]" /> の外で 0 である。<InlineMath math="(x_1, x_2)" /> で <InlineMath math="g\eta > 0" /> なので、連続な正の関数の積分として <InlineMath math="\displaystyle \int_a^b g\eta\,dx > 0" /> となり、仮定に反する。<InlineMath math="g(x_0) < 0" /> の場合も同様である。よって <InlineMath math="(a, b)" /> で <InlineMath math="g = 0" /> であり、連続性から端点でも 0 である。</p>
                <p>後半は、<InlineMath math="k = 2" /> の上の <InlineMath math="\eta" /> が両端で 0 なので <InlineMath math="C^2_0[a, b]" /> に属することから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                補題では「すべての <InlineMath math="\eta" />」という仮定が本質的です。特定の <InlineMath math="\eta" /> だけでは判定できません。
            </p>

            <ContentBox type="example" title={<span>Example 2.1-1 (一つの <InlineMath math="\eta" /> では判定できない)</span>}>
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="g = x - 1/2" /> は 0 でない。しかし <InlineMath math="\eta = x(1 - x)" /> は <InlineMath math="x = 1/2" /> について対称で、<InlineMath math="g" /> は反対称なので</p>
                <BlockMath math="\int_0^1\Big(x - \frac{1}{2}\Big)x(1 - x)\,dx = 0" />
                <p>である。そこで証明のように <InlineMath math="g > 0" /> となる <InlineMath math="[1/2, 1]" /> に台を持つ <InlineMath math="\eta = (x - 1/2)^3(1 - x)^3" /> をとると、<InlineMath math="t = x - 1/2" /> として</p>
                <BlockMath math="\begin{aligned} \int_{1/2}^1 g\eta\,dx &= \int_0^{1/2}t^4\Big(\frac{1}{2} - t\Big)^3dt \\ &= \frac{1}{2^8}\cdot\frac{4!\,3!}{8!} = \frac{1}{71680} > 0 \end{aligned}" />
                <p>となり、<InlineMath math="g \not\equiv 0" /> が検出される（2 行目は <InlineMath math="t = s/2" /> と置換し、ベータ関数 <InlineMath math="\displaystyle \int_0^1 s^4(1 - s)^3ds = 4!\,3!/8!" /> を使った）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー＝ラグランジュ方程式</h2>

            <p className="leading-relaxed">
                第一変分 <InlineMath math="\int (F_u\eta + F_{u'}\eta')\,dx" /> には <InlineMath math="\eta" /> と <InlineMath math="\eta'" /> が混ざっています。第 2 項を部分積分して <InlineMath math="\eta" /> だけの形にすれば、基本補題が使えます。部分積分のため、以下では <InlineMath math="F" /> を <InlineMath math="C^2" /> 級とします。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (オイラー＝ラグランジュ方程式)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級、<InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u')\,dx" /> とし、<InlineMath math="u \in \mathcal{A}" /> とする。<InlineMath math="u" /> が停留関数であるための必要十分条件は、<InlineMath math="[a, b]" /> 上で</p>
                <BlockMath math="F_u(x, u, u') - \frac{d}{dx}F_{u'}(x, u, u') = 0" />
                <p>が成り立つことである。この方程式を<b>オイラー＝ラグランジュ方程式（Euler–Lagrange equation）</b>、略して <b>E-L 方程式</b>という。特に、弱極小・弱極大は E-L 方程式を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F \in C^2" />、<InlineMath math="u \in C^2" /> なので、<InlineMath math="x \mapsto F_{u'}(x, u(x), u'(x))" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="\eta \in C^2_0[a, b]" /> に対して部分積分すると</p>
                <BlockMath math="\int_a^b F_{u'}\eta'\,dx = \big[F_{u'}\eta\big]_a^b - \int_a^b\Big(\frac{d}{dx}F_{u'}\Big)\eta\,dx" />
                <p>で、<InlineMath math="\eta(a) = \eta(b) = 0" /> から境界項は 0 である。Proposition 1.3-1 と合わせて</p>
                <BlockMath math="\delta J[u; \eta] = \int_a^b\Big(F_u - \frac{d}{dx}F_{u'}\Big)\eta\,dx" />
                <p>を得る。括弧内は連続である。<InlineMath math="u" /> が停留関数なら、すべての <InlineMath math="\eta \in C^2_0" /> で左辺が 0 なので、Lemma 2.1-1 から括弧内は恒等的に 0 である。逆に括弧内が 0 なら、上式からすべての <InlineMath math="\eta" /> で <InlineMath math="\delta J = 0" /> である。最後の主張は Theorem 1.3-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\frac{d}{dx}F_{u'}" /> は連鎖律で展開すると <InlineMath math="F_{u'x} + F_{u'u}u' + F_{u'u'}u''" /> なので、E-L 方程式は一般に 2 階の常微分方程式です。その解には名前を付けておきます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (極値曲線)">
                <p>E-L 方程式を満たす <InlineMath math="C^2" /> 級関数（境界条件は問わない）を、汎関数 <InlineMath math="J" /> の<b>極値曲線（extremal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (弧長汎関数の極値曲線)">
                <p><InlineMath math="F = \sqrt{1 + p^2}" /> は <InlineMath math="u" /> を含まないので <InlineMath math="F_u = 0" /> で、E-L 方程式は</p>
                <BlockMath math="\frac{d}{dx}\frac{u'}{\sqrt{1 + u'^2}} = 0" />
                <p>である。よって <InlineMath math="u'/\sqrt{1 + u'^2} = c" />（定数、<InlineMath math="|c| < 1" />）で、<InlineMath math="u'" /> について解くと <InlineMath math="u' = c/\sqrt{1 - c^2}" /> も定数である。極値曲線は直線 <InlineMath math="u = mx + n" /> であり、固定端条件から 2 点を結ぶ線分が唯一の停留関数になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (線形の E-L 方程式)">
                <p><InlineMath math="F = u'^2 + u^2" />、<InlineMath math="[0, 1]" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> とする。<InlineMath math="F_u = 2u" />、<InlineMath math="F_{u'} = 2u'" /> なので E-L 方程式は <InlineMath math="2u - 2u'' = 0" />、すなわち <InlineMath math="u'' = u" /> である。一般解 <InlineMath math="u = A\cosh x + B\sinh x" /> に境界条件を課すと <InlineMath math="A = 0" />、<InlineMath math="B = 1/\sinh 1" /> で</p>
                <BlockMath math="u(x) = \frac{\sinh x}{\sinh 1}" />
                <p>が唯一の停留関数である。これが実際に最小点であることは Example 4.1-4 で確かめる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                E-L 方程式によって、変分問題は常微分方程式の境界値問題に帰着されました。
            </p>

            <ContentBox type="remark" title="E-L 方程式の歴史と地位">
                <p>オイラーは 1744 年の著書で、曲線を折れ線で近似して有限次元の極値問題として扱い、この方程式を得ました。ラグランジュは 1755 年、19 歳のときにオイラーへの手紙で変分 <InlineMath math="\delta" /> を使う解析的な方法を示し、オイラーはこれを高く評価して「変分法（calculus of variations）」と名付けました。E-L 方程式は極値であるための必要条件なので、その解は極値の候補にすぎません。また、E-L 方程式を解かずに、変分問題として近似解を求める方法（リッツ法、有限要素法）も重要です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一積分</h2>

            <p className="leading-relaxed">
                E-L 方程式は 2 階の方程式ですが、ラグランジアンが特定の変数を含まない場合には、1 回積分した 1 階の方程式（第一積分）が得られます。これは次節の具体例で決定的な役割を果たします。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (第一積分)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級、<InlineMath math="u" /> を <InlineMath math="C^2" /> 級の極値曲線とする。</p>
                <p>(1) <InlineMath math="F" /> が <InlineMath math="u" /> を含まなければ、<InlineMath math="F_{u'}" /> は <InlineMath math="x" /> によらず一定である。</p>
                <p>(2) <InlineMath math="F" /> が <InlineMath math="x" /> を含まなければ、次の量は一定である（<b>ベルトラミの公式（Beltrami identity）</b>）。</p>
                <BlockMath math="F - u'F_{u'} = C" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F_u = 0" /> なので E-L 方程式は <InlineMath math="\frac{d}{dx}F_{u'} = 0" /> である。</p>
                <p>(2) 一般の <InlineMath math="F" /> について、連鎖律から</p>
                <BlockMath math="\begin{aligned} \frac{d}{dx}(F - u'F_{u'}) &= F_x + F_uu' + F_{u'}u'' \\ &\quad - u''F_{u'} - u'\frac{d}{dx}F_{u'} \\ &= F_x + u'\Big(F_u - \frac{d}{dx}F_{u'}\Big) \end{aligned}" />
                <p>である。極値曲線では括弧内が 0 なので、<InlineMath math="\frac{d}{dx}(F - u'F_{u'}) = F_x" /> となる。<InlineMath math="F_x = 0" /> なら右辺は 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.1-3 の解で、ベルトラミの公式を確かめておきます。
            </p>

            <ContentBox type="example" title="Example 2.1-4 (ベルトラミの公式の確認)">
                <p><InlineMath math="F = u'^2 + u^2" /> は <InlineMath math="x" /> を含まないので、<InlineMath math="F - u'F_{u'} = u'^2 + u^2 - 2u'^2 = u^2 - u'^2" /> は一定のはずである。<InlineMath math="u = \sinh x/\sinh 1" /> を代入すると</p>
                <BlockMath math="u^2 - u'^2 = \frac{\sinh^2x - \cosh^2x}{\sinh^2 1} = -\frac{1}{\sinh^2 1}" />
                <p>で、確かに <InlineMath math="x" /> によらない。この量は Chapter 5 で導入するハミルトニアンの符号を変えたものであり、力学ではエネルギーの保存則に当たる（Chapter 6 のネーターの定理で統一的に説明される）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次節では、ベルトラミの公式を使って、最速降下線や測地線などの古典的な問題を解きます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="\eta" /> について <InlineMath math="\int g\eta = 0" /> なら、連続関数 <InlineMath math="g" /> は 0 である（変分法の基本補題）。</li>
                    <li>停留関数であることは、E-L 方程式 <InlineMath math="F_u - \frac{d}{dx}F_{u'} = 0" /> と同値である。</li>
                    <li>E-L 方程式の解を極値曲線といい、弧長の極値曲線は直線である。</li>
                    <li><InlineMath math="F" /> が <InlineMath math="u" /> を含まなければ <InlineMath math="F_{u'}" /> が、<InlineMath math="x" /> を含まなければ <InlineMath math="F - u'F_{u'}" /> が一定である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
