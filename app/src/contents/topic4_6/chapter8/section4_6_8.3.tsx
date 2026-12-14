import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_2 } from '../figures/Figures';

export default function MayerVietorisSequence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多様体を2つの開集合に分けると、全体のコホモロジーを部分から計算できます。その道具がマイヤー＝ビートリス完全系列です。まず代数の準備をします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球面は、2つの可縮な開集合で覆えます。それぞれの情報は単純なので、重なりの情報と合わせれば全体がわかるはずです。これを正確にするのが完全系列の言葉です。</p>
            <p className="leading-relaxed">球面や円周は、この方法で計算できる代表例です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">完全系列</h2>

            <ContentBox type="definition" title="Definition 8.3-1 (完全系列と余鎖複体)">
                <p>線形写像の列 <InlineMath math="A \xrightarrow{f} B \xrightarrow{g} C" /> は、<InlineMath math="\mathrm{Im}\,f = \mathrm{Ker}\,g" /> のとき <InlineMath math="B" /> で<b>完全（exact）</b>という。ベクトル空間と線形写像の列 <InlineMath math="A^k \xrightarrow{d} A^{k+1}" /> で <InlineMath math="d \circ d = 0" /> のものを<b>余鎖複体（cochain complex）</b>といい、<InlineMath math="H^k(A) = \mathrm{Ker}\,d/\mathrm{Im}\,d" /> をそのコホモロジーという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (短完全系列)">
                <p><InlineMath math="0 \to \mathbb{R} \to \mathbb{R}^2 \to \mathbb{R} \to 0" />、<InlineMath math="a \mapsto (a,a)" />、<InlineMath math="(a,b) \mapsto b - a" /> は、すべての場所で完全である。両端が <InlineMath math="0" /> の完全系列を短完全系列という。</p>
            </ContentBox>
            <p className="leading-relaxed">短完全系列があると、コホモロジーの長い完全系列が現れます。</p>

            <ContentBox type="lemma" title="Lemma 8.3-1 (ジグザグ補題)">
                <p>余鎖複体の短完全系列 <InlineMath math="0 \to A \xrightarrow{\alpha} B \xrightarrow{\beta} C \to 0" />（<InlineMath math="\alpha, \beta" /> は <InlineMath math="d" /> と可換）があれば、次の長完全系列が存在する。</p>
                <BlockMath math="\begin{aligned} \cdots &\to H^k(A) \to H^k(B) \to H^k(C) \\ &\xrightarrow{\delta} H^{k+1}(A) \to H^{k+1}(B) \to \cdots \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b><InlineMath math="\delta" /> の定義。</b> <InlineMath math="c \in C^k" />、<InlineMath math="dc = 0" /> に対し、<InlineMath math="\beta b = c" /> となる <InlineMath math="b" /> をとる。<InlineMath math="\beta(db) = dc = 0" /> なので <InlineMath math="db = \alpha a" /> となる <InlineMath math="a" /> がある。<InlineMath math="\alpha(da) = ddb = 0" /> と単射性より <InlineMath math="da = 0" /> である。<InlineMath math="\delta[c] = [a]" /> と定める。<InlineMath math="b" /> を <InlineMath math="b + \alpha a'" /> に変えると <InlineMath math="a" /> は <InlineMath math="a + da'" /> になり、<InlineMath math="c" /> を <InlineMath math="c + dc'" /> に変えると <InlineMath math="b" /> に <InlineMath math="db'" />（<InlineMath math="\beta b' = c'" />）が加わるだけで <InlineMath math="db" /> は変わらないので、well-defined である。</p>
                <p><b><InlineMath math="H^k(B)" /> で完全。</b> <InlineMath math="\beta\alpha = 0" /> である。<InlineMath math="\beta b = dc'" />、<InlineMath math="db = 0" /> ならば、<InlineMath math="\beta b' = c'" /> をとると <InlineMath math="\beta(b - db') = 0" /> で、<InlineMath math="b - db' = \alpha a" />、<InlineMath math="da = 0" /> となる。</p>
                <p><b><InlineMath math="H^k(C)" /> で完全。</b> <InlineMath math="c = \beta b" />、<InlineMath math="db = 0" /> ならば <InlineMath math="a = 0" /> にとれる。逆に <InlineMath math="a = da'" /> ならば <InlineMath math="b - \alpha a'" /> は閉で、<InlineMath math="\beta" /> で <InlineMath math="c" /> に移る。</p>
                <p><b><InlineMath math="H^{k+1}(A)" /> で完全。</b> <InlineMath math="\alpha a = db" /> なので <InlineMath math="\alpha\delta = 0" /> である。逆に <InlineMath math="\alpha a = db" /> ならば、<InlineMath math="c = \beta b" /> は閉で、<InlineMath math="\delta[c] = [a]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">完全系列では、ある写像の像が次の写像の核に一致します。わかっている項の次元から、わからない項の次元を線形代数で決定できるのが利点です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">マイヤー＝ビートリス完全系列</h2>
            <p className="leading-relaxed"><InlineMath math="M = U \cup V" /> を開被覆とし、形式の制限から次の2つの写像を作ります。<InlineMath math="\alpha\omega = (\omega|_U, \omega|_V)" />、<InlineMath math="\beta(a,b) = b|_{U\cap V} - a|_{U \cap V}" /> です。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (マイヤー＝ビートリス完全系列)">
                <p>次の長完全系列が存在する。</p>
                <BlockMath math="\begin{aligned} \cdots &\to H^k(M) \to H^k(U) \oplus H^k(V) \\ &\to H^k(U \cap V) \xrightarrow{\delta} H^{k+1}(M) \to \cdots \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>形式の列</p>
                <BlockMath math="\begin{aligned} 0 \to \Omega^k(M) &\xrightarrow{\alpha} \Omega^k(U) \oplus \Omega^k(V) \\ &\xrightarrow{\beta} \Omega^k(U \cap V) \to 0 \end{aligned}" />
                <p>の完全性を示せば、Lemma 8.3-1 が使える。<InlineMath math="\alpha" /> は単射である。<InlineMath math="\mathrm{Ker}\,\beta" /> の元は重なりで一致するので貼り合わせられ、<InlineMath math="\mathrm{Im}\,\alpha" /> に等しい。<InlineMath math="\beta" /> の全射性には、<InlineMath math="\{U,V\}" /> に従属する1の分割 <InlineMath math="\rho_U + \rho_V = 1" /> を使う。<InlineMath math="\tau \in \Omega^k(U \cap V)" /> に対し、<InlineMath math="a = -\rho_V\tau" /> は <InlineMath math="U" /> へ、<InlineMath math="b = \rho_U\tau" /> は <InlineMath math="V" /> へ、<InlineMath math="0" /> で滑らかに拡張できる。<InlineMath math="b - a = (\rho_U + \rho_V)\tau = \tau" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">連結準同型は、次数を1つ上げる写像です。重なりの上の閉形式を、切断関数を使って2つの部分に分け、その微分を貼り合わせて作ります。</p>
            <p className="leading-relaxed">系列を使うときは、まず覆いを選び、各部分と重なりのコホモロジーを書き出します。次に、系列の中の写像が単射か全射かを調べます。完全性から、残りの項の次元が決まります。この手順は、多くの空間に繰り返し適用できます。覆いは、各部分がなるべく単純になるように選びます。</p>

            <p className="leading-relaxed">連結準同型 <InlineMath math="\delta" /> は具体的に書けます。閉形式 <InlineMath math="\tau" /> に対し、<InlineMath math="\delta[\tau]" /> は、<InlineMath math="U" /> 上で <InlineMath math="-d(\rho_V\tau)" />、<InlineMath math="V" /> 上で <InlineMath math="d(\rho_U\tau)" /> となる <InlineMath math="M" /> の閉形式の類です。</p>

            <ContentBox type="example" title="Example 8.3-2 (円周)">
                <p><InlineMath math="S^1" /> を2つの開弧 <InlineMath math="U, V" /> で覆うと、<InlineMath math="U \cap V" /> は2つの弧である。系列の始めは</p>
                <BlockMath math="\begin{aligned} 0 \to H^0(S^1) \to \mathbb{R}^2 &\xrightarrow{\beta} \mathbb{R}^2 \\ &\xrightarrow{\delta} H^1(S^1) \to 0 \end{aligned}" />
                <p>で、<InlineMath math="\beta(a,b) = (b-a, b-a)" /> の階数は <InlineMath math="1" /> である。よって <InlineMath math="H^1(S^1) \cong \mathbb{R}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<>円周の開被覆。</>}>
                <Fig8_3_2 />
            </Figure>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="部分から全体へ">
                <p>同じ形の完全系列は、ホモロジーや層のコホモロジーでも現れます。局所的にはわかっている情報を貼り合わせて全体を計算するという、現代の幾何学の基本的な方法です。</p>
            </ContentBox>
            <p className="leading-relaxed">マイヤー＝ビートリス完全系列は、コホモロジーを計算する最も基本的な道具です。次節では、これを具体的な空間に適用します。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>余鎖複体の短完全系列は、コホモロジーの長完全系列を生む（Lemma 8.3-1）。</li>
                    <li>1の分割により、形式の制限の列は短完全系列になる。</li>
                    <li>開被覆 <InlineMath math="U \cup V" /> に対し、マイヤー＝ビートリス完全系列が得られる（Theorem 8.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
