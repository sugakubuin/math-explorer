import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4141 } from '../figures/Figures';

export default function Content4_14_1_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">多重線形代数学のテンソル代数 <InlineMath math="T(V)" /> は、ベクトル空間 <InlineMath math="V" /> の元を自由に掛け合わせてできる代数でした。そこでは <InlineMath math="x \otimes y" /> と <InlineMath math="y \otimes x" /> は、一般に別の元です。一方、多項式の世界では、変数の積は順序を入れ替えても変わりません。この章では、<InlineMath math="V" /> の元を「可換に」掛け合わせてできる代数を作り、それが多項式環を座標によらない形で言い直したものであることを確かめます。</p>

            <p className="leading-relaxed">以下、<InlineMath math="K" /> を体とし、<InlineMath math="V" /> を <InlineMath math="K" /> 上のベクトル空間とします。可換性を手に入れる方法は単純です。テンソル代数の中で、<InlineMath math="x \otimes y - y \otimes x" /> の形の元をすべて <InlineMath math="0" /> とみなしてしまえばよいのです。環論で学んだように、ある元たちを <InlineMath math="0" /> にするには、それらが生成する両側イデアルで割ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称代数の定義</h2>

            <p className="leading-relaxed">まず定義を与えます。割る相手は、交換子が生成する両側イデアルです。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (対称代数)">
                <p><InlineMath math="x \otimes y - y \otimes x" />（<InlineMath math="x, y \in V" />）全体で生成される <InlineMath math="T(V)" /> の両側イデアルを <InlineMath math="J" /> とする。剰余環</p>
                <BlockMath math="S(V) = T(V) / J" />
                <p className="mt-2">を <InlineMath math="V" /> の<b>対称代数</b>（symmetric algebra）という。<InlineMath math="\mathrm{Sym}(V)" />、<InlineMath math="S^{\bullet} V" /> とも書く。<InlineMath math="S(V)" /> の積は、記号を省いて <InlineMath math="xy" /> と書く。<InlineMath math="V^{\otimes k}" /> の <InlineMath math="S(V)" /> における像を <InlineMath math="S(V)_k" /> と書き、<InlineMath math="V" /> の <InlineMath math="k" /> 次<b>対称冪</b>（symmetric power）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (1次元の場合)">
                <p><InlineMath math="V = Ke" /> とする。<InlineMath math="x = ae" />、<InlineMath math="y = be" /> に対し</p>
                <BlockMath math="x \otimes y - y \otimes x = (ab - ba) \, e \otimes e = 0" />
                <p className="mt-2">であるから <InlineMath math="J = 0" /> であり、<InlineMath math="S(V) = T(V)" /> である。<InlineMath math="S(V)_k" /> は <InlineMath math="e^k" /> を基底とする 1 次元の空間になる。</p>
            </ContentBox>

            <p className="leading-relaxed">1次元では割るものが何もありませんが、2次元以上では事情が変わります。たとえば <InlineMath math="\dim V = 2" /> の基底 <InlineMath math="e_1, e_2" /> をとると、<InlineMath math="e_1 \otimes e_2" /> と <InlineMath math="e_2 \otimes e_1" /> は <InlineMath math="T(V)" /> では一次独立ですが、<InlineMath math="S(V)" /> では同じ元 <InlineMath math="e_1 e_2" /> になります。次の命題は、割ったあとも次数の区別が保たれ、積が本当に可換になることを保証します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (次数への分解と可換性)">
                <p>次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="J" /> は斉次部分の直和であり、<InlineMath math="J \cap V^{\otimes 0} = 0" />、<InlineMath math="J \cap V^{\otimes 1} = 0" /> である。</li>
                    <li><InlineMath math="\displaystyle S(V) = \bigoplus_{k \geq 0} S(V)_k" /> であり、<InlineMath math="S(V)_k S(V)_l \subset S(V)_{k+l}" /> が成り立つ。</li>
                    <li><InlineMath math="S(V)" /> は可換環である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成元 <InlineMath math="x \otimes y - y \otimes x" /> は 2 次の斉次元である。<InlineMath math="J" /> の元は <InlineMath math="a (x \otimes y - y \otimes x) b" />（<InlineMath math="a, b" /> は斉次元）の形の元の和で書けるので、<InlineMath math="J" /> は斉次元で張られ、斉次部分の直和になる。これらの元の次数は 2 以上だから、0 次と 1 次の部分は <InlineMath math="0" /> である。</p>
                <p className="mt-2">したがって</p>
                <BlockMath math="S(V) = \bigoplus_{k} V^{\otimes k} / (J \cap V^{\otimes k})" />
                <p className="mt-2">となり、積が次数を加えることは <InlineMath math="T(V)" /> の性質から従う。</p>
                <p className="mt-2">最後に、<InlineMath math="S(V)" /> は <InlineMath math="V" /> の像で代数として生成され、生成元どうしは <InlineMath math="xy = yx" /> を満たす。よって任意の元どうしが可換である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の第1の主張から、特に自然な写像 <InlineMath math="V \to S(V)" /> は単射です。そこで今後は <InlineMath math="V" /> の元と <InlineMath math="S(V)" /> の 1 次の元を同じものとみなし、<InlineMath math="V = S(V)_1" /> と考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性</h2>

            <p className="leading-relaxed">対称代数の本当の価値は、その定義の仕方ではなく、次の性質にあります。<InlineMath math="V" /> から可換な代数への線形写像は、すべて自動的に <InlineMath math="S(V)" /> からの代数準同型に延長されるのです。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (対称代数の普遍性)">
                <p><InlineMath math="A" /> を可換な <InlineMath math="K" />-代数、<InlineMath math="f : V \to A" /> を線形写像とする。このとき、</p>
                <BlockMath math="F|_V = f" />
                <p className="mt-2">を満たす代数準同型 <InlineMath math="F : S(V) \to A" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テンソル代数の普遍性（3-11 多重線形代数学I の Theorem 3.2-1）により、<InlineMath math="f" /> を延長する代数準同型 <InlineMath math="\tilde{f} : T(V) \to A" /> が存在する。<InlineMath math="A" /> は可換なので</p>
                <BlockMath math="\begin{aligned} &\tilde{f}(x \otimes y - y \otimes x) \\ &= f(x) f(y) - f(y) f(x) = 0 \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="\ker \tilde{f}" /> は <InlineMath math="J" /> の生成元を含み、したがって <InlineMath math="J" /> を含む。ゆえに <InlineMath math="\tilde{f}" /> は代数準同型 <InlineMath math="F : S(V) \to A" /> を誘導する。</p>
                <p className="mt-2"><InlineMath math="S(V)" /> は <InlineMath math="V" /> で生成されるから、<InlineMath math="V" /> 上で <InlineMath math="f" /> に一致する代数準同型はこれだけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">普遍性は、図式で描くと見通しがよくなります。左の <InlineMath math="V" /> から右下の <InlineMath math="A" /> へ向かう線形写像 <InlineMath math="f" /> が与えられると、上の <InlineMath math="S(V)" /> を経由する道が、ただ一通りに定まります。</p>

            <Figure label="Figure 1.1-1" caption={<>対称代数の普遍性。<InlineMath math="F" /> は <InlineMath math="\iota" /> との合成が <InlineMath math="f" /> になる唯一の代数準同型である</>}>
                <Fig4141 />
            </Figure>

            <p className="leading-relaxed">具体的な線形写像で、延長がどのように計算されるかを見ておきます。</p>

            <ContentBox type="example" title="Example 1.1-2 (線形形式の延長)">
                <p>線形形式 <InlineMath math="\varphi : V \to K" /> に、可換代数 <InlineMath math="A = K" /> をとって普遍性を使うと、代数準同型 <InlineMath math="F : S(V) \to K" /> で</p>
                <BlockMath math="F(v_1 v_2 \cdots v_k) = \varphi(v_1) \cdots \varphi(v_k)" />
                <p className="mt-2">を満たすものが得られる。たとえば <InlineMath math="V = K^2" />、<InlineMath math="\varphi(a e_1 + b e_2) = a + 2b" /> のとき、<InlineMath math="(e_1 + e_2)^2 = e_1^2 + 2 e_1 e_2 + e_2^2" /> の値は、左辺で <InlineMath math="3^2 = 9" />、右辺で <InlineMath math="1 + 4 + 4 = 9" /> となり一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">普遍性からは、二つの重要な帰結がすぐに得られます。一つは、線形写像が対称代数の間の準同型を引き起こすことです。もう一つは、普遍性をもつ代数は本質的に一つしかないことです。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (関手性と一意性)">
                <p>次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>線形写像 <InlineMath math="g : V \to W" /> は、<InlineMath math="v \mapsto g(v)" /> を延長する代数準同型 <InlineMath math="S(g) : S(V) \to S(W)" /> をただ一つ誘導し、<InlineMath math="S(h \circ g) = S(h) \circ S(g)" /> が成り立つ。</li>
                    <li>可換代数 <InlineMath math="B" /> と線形写像 <InlineMath math="j : V \to B" /> が定理と同じ普遍性をもつならば、<InlineMath math="F \circ \iota = j" /> を満たす同型 <InlineMath math="F : S(V) \to B" /> が存在する。ここで <InlineMath math="\iota : V \to S(V)" /> は自然な写像である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1の主張：<InlineMath math="W \subset S(W)" /> との合成 <InlineMath math="V \to S(W)" /> に普遍性を適用して <InlineMath math="S(g)" /> を得る。<InlineMath math="S(h) \circ S(g)" /> と <InlineMath math="S(h \circ g)" /> は <InlineMath math="V" /> 上で一致するので、一意性から等しい。</p>
                <p className="mt-2">第2の主張：<InlineMath math="S(V)" /> の普遍性から <InlineMath math="F \circ \iota = j" /> となる <InlineMath math="F" /> が、<InlineMath math="B" /> の普遍性から <InlineMath math="G \circ j = \iota" /> となる <InlineMath math="G : B \to S(V)" /> が得られる。<InlineMath math="G \circ F" /> と恒等写像はともに <InlineMath math="\iota" /> を延長するから、<InlineMath math="G \circ F = \mathrm{id}" /> である。同様に <InlineMath math="F \circ G = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この普遍性による見方は、以後の章でも繰り返し使います。最後に、その考え方を整理しておきます。</p>

            <ContentBox type="remark" title="普遍性で対象を特徴づける">
                <p>対称代数は、テンソル代数の商として具体的に作りました。しかし、命題の第2の主張が示すように、大切なのは作り方ではなく普遍性です。多項式環や外積代数も同じように普遍性で特徴づけられます。この見方をしておくと、次の節で対称代数と多項式環が同じものであることを示すときに、元を一つずつ比べる必要がなくなります。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、可換な積をもつ代数が、基底を使わずに定義できました。次の節では、基底を選んでこの代数の中身を具体的に調べます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対称代数は <InlineMath math="S(V) = T(V)/J" /> であり、<InlineMath math="J" /> は交換子が生成する両側イデアルである。</li>
                    <li><InlineMath math="S(V)" /> は可換な次数付きの代数で、<InlineMath math="S(V)_1 = V" /> とみなせる。</li>
                    <li>可換代数への線形写像は、<InlineMath math="S(V)" /> からの代数準同型にただ一通りに延長される。</li>
                    <li>線形写像 <InlineMath math="g" /> は準同型 <InlineMath math="S(g)" /> を誘導し、普遍性をもつ代数は同型を除いて一つである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
