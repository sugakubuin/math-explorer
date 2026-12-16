import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LegendreTransformAndMomentum() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                E-L 方程式は未知関数 <InlineMath math="u" /> についての 2 階の方程式でした。ハミルトンは、<InlineMath math="u'" /> の代わりに「運動量」<InlineMath math="p = F_{u'}" /> を新しい未知関数として導入し、方程式を <InlineMath math="(u, p)" /> についての連立 1 階の形に書き換えました。この書き換えの鍵になるのが、関数とその導関数の役割を入れ替えるルジャンドル変換です。この節では、一般化運動量とハミルトニアンを定義し、その基本的な性質を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般化運動量とハミルトニアン</h2>

            <p className="leading-relaxed">
                E-L 方程式 <InlineMath math="\frac{d}{dx}F_{u'} = F_u" /> では、<InlineMath math="F_{u'}" /> という量の変化率が <InlineMath math="F_u" /> で与えられています。力学では <InlineMath math="F_{u'}" /> は運動量に当たるので、この量に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (一般化運動量)">
                <p>ラグランジアン <InlineMath math="F(x, u, u')" /> に対し、</p>
                <BlockMath math="p = F_{u'}(x, u, u')" />
                <p>を <InlineMath math="u" /> に共役な<b>一般化運動量（generalized momentum）</b>または<b>正準運動量（canonical momentum）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (一般化運動量の計算)">
                <p>(1) 質点の力学 <InlineMath math="F = \frac{m}{2}u'^2 - V(u)" />（<InlineMath math="x" /> は時間）では <InlineMath math="p = mu'" /> で、通常の運動量（質量 × 速度）である。</p>
                <p>(2) 弧長 <InlineMath math="F = \sqrt{1 + u'^2}" /> では <InlineMath math="p = u'/\sqrt{1 + u'^2}" /> である。曲線の接線と <InlineMath math="x" /> 軸のなす角を <InlineMath math="\theta" /> とすると <InlineMath math="p = \sin\theta" /> なので、<InlineMath math="|p| < 1" /> の値しかとらない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p" /> を新しい変数にするには、<InlineMath math="p = F_{u'}" /> を <InlineMath math="u'" /> について解けなければなりません。<InlineMath math="F_{u'u'} > 0" />（強化されたルジャンドル条件、§4.2 備考）なら、<InlineMath math="u' \mapsto F_{u'}" /> は狭義単調増加なので、これが可能です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (ルジャンドル変換とハミルトニアン)">
                <p><InlineMath math="F(x, u, q)" /> は <InlineMath math="C^2" /> 級で <InlineMath math="F_{qq} > 0" /> を満たし、各 <InlineMath math="(x, u)" /> について <InlineMath math="q \mapsto F_q(x, u, q)" /> が <InlineMath math="\mathbb{R}" /> から開区間 <InlineMath math="I_{x,u}" /> への全単射であるとする。その逆関数を <InlineMath math="q = \psi(x, u, p)" /> と書き、<InlineMath math="p \in I_{x,u}" /> に対して</p>
                <BlockMath math="H(x, u, p) = p\,\psi(x, u, p) - F\big(x, u, \psi(x, u, p)\big)" />
                <p>と定める。<InlineMath math="H" /> を<b>ハミルトニアン（Hamiltonian）</b>といい、<InlineMath math="F" /> から <InlineMath math="H" /> を得る操作を（<InlineMath math="q" /> についての）<b>ルジャンドル変換（Legendre transform）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (ハミルトニアンの計算)">
                <p>(1) <InlineMath math="F = \frac{m}{2}q^2 - V(u)" /> では <InlineMath math="p = mq" />、<InlineMath math="\psi = p/m" /> なので</p>
                <BlockMath math="H = p\cdot\frac{p}{m} - \frac{m}{2}\Big(\frac{p}{m}\Big)^2 + V(u) = \frac{p^2}{2m} + V(u)" />
                <p>で、運動エネルギーとポテンシャルの和、すなわち全エネルギーである。</p>
                <p>(2) 弧長 <InlineMath math="F = \sqrt{1 + q^2}" /> では <InlineMath math="p = q/\sqrt{1 + q^2}" /> を解いて <InlineMath math="\psi = p/\sqrt{1 - p^2}" />（<InlineMath math="|p| < 1" />）、<InlineMath math="1 + \psi^2 = 1/(1 - p^2)" /> なので</p>
                <BlockMath math="H = \frac{p^2}{\sqrt{1 - p^2}} - \frac{1}{\sqrt{1 - p^2}} = -\sqrt{1 - p^2}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ハミルトニアンの偏導関数は、もとのラグランジアンの偏導関数と簡単な関係で結ばれています。これが次節の正準方程式の基礎になります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (ハミルトニアンの偏導関数)">
                <p>Definition 5.1-2 の仮定のもとで、<InlineMath math="H" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="q = \psi(x, u, p)" /> として</p>
                <BlockMath math="\begin{aligned} H_p &= q, \\ H_u &= -F_u(x, u, q), \\ H_x &= -F_x(x, u, q) \end{aligned}" />
                <p>が成り立つ。さらに <InlineMath math="H_p = \psi" /> は <InlineMath math="p" /> について微分可能で、<InlineMath math="H_{pp} = 1/F_{qq}(x, u, q) > 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi(x, u, q) = F_q(x, u, q)" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\Phi_q = F_{qq} \ne 0" /> なので、逆関数定理（陰関数定理）から <InlineMath math="\psi" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="F_q(x, u, \psi) = p" /> に注意して <InlineMath math="H = p\psi - F(x, u, \psi)" /> を微分すると</p>
                <BlockMath math="\begin{aligned} H_p &= \psi + p\psi_p - F_q\psi_p = \psi, \\ H_u &= p\psi_u - F_u - F_q\psi_u = -F_u, \\ H_x &= p\psi_x - F_x - F_q\psi_x = -F_x \end{aligned}" />
                <p>である。右辺はいずれも連続なので <InlineMath math="H" /> は <InlineMath math="C^1" /> 級である。最後に、<InlineMath math="F_q(x, u, \psi(x, u, p)) = p" /> を <InlineMath math="p" /> で微分すると <InlineMath math="F_{qq}\psi_p = 1" /> なので、<InlineMath math="H_{pp} = \psi_p = 1/F_{qq}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆変換と幾何学的意味</h2>

            <p className="leading-relaxed">
                Proposition 5.1-1 から <InlineMath math="H" /> も <InlineMath math="p" /> について狭義凸です。そこで <InlineMath math="H" /> をもう一度ルジャンドル変換すると、もとの <InlineMath math="F" /> に戻ります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (ルジャンドル変換の対合性)">
                <p>Definition 5.1-2 の仮定のもとで、<InlineMath math="p \mapsto H_p(x, u, p)" /> は <InlineMath math="I_{x,u}" /> から <InlineMath math="\mathbb{R}" /> への全単射で、その逆関数は <InlineMath math="q \mapsto F_q(x, u, q)" /> である。さらに、<InlineMath math="p = F_q(x, u, q)" /> とおくと</p>
                <BlockMath math="q\,p - H(x, u, p) = F(x, u, q)" />
                <p>が成り立つ。すなわち、<InlineMath math="H" /> の <InlineMath math="p" /> についてのルジャンドル変換は <InlineMath math="F" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.1-1 から <InlineMath math="H_p = \psi" /> で、<InlineMath math="\psi" /> は <InlineMath math="F_q" /> の逆関数なので、<InlineMath math="H_p" /> は全単射でその逆関数は <InlineMath math="F_q" /> である。<InlineMath math="p = F_q(x, u, q)" /> なら <InlineMath math="\psi(x, u, p) = q" /> なので、<InlineMath math="H" /> の定義から <InlineMath math="H = pq - F(x, u, q)" />、すなわち <InlineMath math="qp - H = F" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                力学の例で、ハミルトニアンからラグランジアンが復元されることを確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (ラグランジアンの復元)">
                <p><InlineMath math="H = \frac{p^2}{2m} + V(u)" /> では <InlineMath math="H_p = p/m = q" /> から <InlineMath math="p = mq" /> で</p>
                <BlockMath math="qp - H = mq^2 - \frac{mq^2}{2} - V(u) = \frac{m}{2}q^2 - V(u)" />
                <p>となり、もとのラグランジアン（運動エネルギー − ポテンシャル）が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (ヤングの不等式)">
                <p><InlineMath math="r > 1" /> とし、<InlineMath math="1/r + 1/s = 1" /> で <InlineMath math="s" /> を定める。<InlineMath math="F(q) = |q|^r/r" /> では <InlineMath math="F'(q) = |q|^{r-2}q" /> で、<InlineMath math="(r - 1)(s - 1) = 1" /> から逆関数は <InlineMath math="\psi(p) = |p|^{s-2}p" /> である。<InlineMath math="(s - 1)r = s" /> を使うと</p>
                <BlockMath math="H(p) = |p|^s - \frac{|p|^{(s-1)r}}{r} = |p|^s\Big(1 - \frac{1}{r}\Big) = \frac{|p|^s}{s}" />
                <p>である。<InlineMath math="q \mapsto pq - F(q)" /> は凹関数で、<InlineMath math="F'(q) = p" />、すなわち <InlineMath math="q = \psi(p)" /> で最大値 <InlineMath math="H(p)" /> をとるので、すべての <InlineMath math="p, q" /> で</p>
                <BlockMath math="pq \le \frac{|q|^r}{r} + \frac{|p|^s}{s}" />
                <p>が成り立つ。これはヤングの不等式で、ヘルダーの不等式の証明に使われる。<InlineMath math="r = s = 2" /> では <InlineMath math="pq \le (p^2 + q^2)/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 5.1-4 は、<InlineMath math="H(p)" /> が「<InlineMath math="pq - F(q)" /> の最大値」として特徴づけられることを示しています。この見方は図形的にも理解できます。
            </p>

            <ContentBox type="remark" title="幾何学的意味と凸共役">
                <p>凸関数 <InlineMath math="y = F(q)" /> のグラフに、傾き <InlineMath math="p" /> の接線を引きます。接点を <InlineMath math="q_0" /> とすると、接線は <InlineMath math="y = pq - (pq_0 - F(q_0)) = pq - H(p)" /> なので、<InlineMath math="-H(p)" /> は接線の <InlineMath math="y" /> 切片です。つまりルジャンドル変換は、凸関数をグラフの点の集まりとしてではなく、接線の集まりとして記述し直す操作です。この考え方を微分できない凸関数にも広げたものが凸共役（フェンシェル共役）</p>
                <BlockMath math="F^*(p) = \sup_q\big(pq - F(q)\big)" />
                <p>で、凸解析の中心的な概念です。熱力学で内部エネルギーから自由エネルギーへ変数を取り替える操作も、ルジャンドル変換です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ルジャンドル変換と一般化運動量」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「正準方程式」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一般化運動量は <InlineMath math="p = F_{u'}" /> であり、質点の力学では通常の運動量になる。</li>
                    <li><InlineMath math="F_{u'u'} > 0" /> のもとで <InlineMath math="u'" /> を <InlineMath math="p" /> で表し、ハミルトニアン <InlineMath math="H = pu' - F" /> を定める（ルジャンドル変換）。</li>
                    <li><InlineMath math="H_p = u'" />、<InlineMath math="H_u = -F_u" />、<InlineMath math="H_{pp} = 1/F_{u'u'}" /> が成り立つ。</li>
                    <li>ルジャンドル変換を 2 回行うともとに戻り、<InlineMath math="\displaystyle H(p) = \max_q(pq - F(q))" /> と特徴づけられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
