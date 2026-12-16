import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4142 } from '../figures/Figures';

export default function Content4_14_1_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の対称代数は、基底を使わずに定義しました。この節では基底を一つ選び、<InlineMath math="S(V)" /> がなじみの深い多項式環そのものになることを確かめます。これによって、<InlineMath math="S(V)" /> の元の書き方や各次数の次元が、完全に分かるようになります。</p>

            <p className="leading-relaxed">多変数多項式環の定義と、その普遍性（3-9 環論 の Theorem 8.1-2）を思い出しておきます。多項式環 <InlineMath math="K[x_1, \ldots, x_n]" /> からの環準同型は、変数の行き先を自由に指定するだけで決まるのでした。対称代数からの準同型も、基底の行き先を指定すれば決まります。二つの普遍性はとてもよく似ているので、両方向の写像を作って互いに逆であることを示せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式環との同型</h2>

            <ContentBox type="theorem" title="Theorem 1.2-1 (対称代数と多項式環の同型)">
                <p><InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="V" /> の基底とする。このとき、<InlineMath math="e_i \mapsto x_i" /> を満たす代数同型</p>
                <BlockMath math="S(V) \cong K[x_1, \ldots, x_n]" />
                <p className="mt-2">が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>線形写像 <InlineMath math="f : V \to K[x_1, \ldots, x_n]" /> を <InlineMath math="f(e_i) = x_i" /> で定める。対称代数の普遍性から、これを延長する代数準同型 <InlineMath math="F : S(V) \to K[x_1, \ldots, x_n]" /> が得られる。</p>
                <p className="mt-2">逆向きには、多項式環の普遍性から、<InlineMath math="K" /> の元を <InlineMath math="S(V)" /> の定数に移し <InlineMath math="x_i" /> を <InlineMath math="e_i" /> に移す環準同型 <InlineMath math="G : K[x_1, \ldots, x_n] \to S(V)" /> が得られる。</p>
                <p className="mt-2"><InlineMath math="G \circ F" /> は <InlineMath math="e_i" /> を <InlineMath math="e_i" /> に移すので、<InlineMath math="V" /> 上で恒等写像である。<InlineMath math="S(V)" /> は <InlineMath math="V" /> で生成されるから <InlineMath math="G \circ F = \mathrm{id}" /> である。<InlineMath math="F \circ G" /> は定数と <InlineMath math="x_i" /> を動かさないので、<InlineMath math="F \circ G = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この同型のもとで、<InlineMath math="S(V)" /> の元は、基底 <InlineMath math="e_i" /> を変数とする多項式として書けます。特に各次数の基底と次元が、単項式を数えるだけで分かります。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (対称冪の基底と次元)">
                <p><InlineMath math="S(V)_k" /> の基底は、単項式 <InlineMath math="e_1^{a_1} e_2^{a_2} \cdots e_n^{a_n}" />（<InlineMath math="a_1 + \cdots + a_n = k" />）の全体である。したがって</p>
                <BlockMath math="\dim S(V)_k = \binom{n + k - 1}{k}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式は単項式の線形結合としてただ一通りに書ける（3-9 環論 の Proposition 8.1-1）。同型は次数を保つから、<InlineMath math="k" /> 次の単項式が <InlineMath math="S(V)_k" /> の基底になる。</p>
                <p className="mt-2"><InlineMath math="a_1 + \cdots + a_n = k" /> の非負整数解は、<InlineMath math="k" /> 個の丸と <InlineMath math="n - 1" /> 個の仕切りの並べ方と一対一に対応する。その個数は二項係数 <InlineMath math="\binom{n + k - 1}{k}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">低い次数で、基底を書き出してみます。</p>

            <ContentBox type="example" title="Example 1.2-1 (3変数の単項式)">
                <p><InlineMath math="n = 3" /> のとき、<InlineMath math="S(V)_2" /> の基底は</p>
                <BlockMath math="\begin{aligned} &e_1^2, \ e_2^2, \ e_3^2, \\ &e_1 e_2, \ e_1 e_3, \ e_2 e_3 \end{aligned}" />
                <p className="mt-2">の <InlineMath math="6" /> 個であり、<InlineMath math="\displaystyle \binom{4}{2} = 6" /> と合う。<InlineMath math="S(V)_3" /> の基底は、下の図に並べた <InlineMath math="\displaystyle \binom{5}{3} = 10" /> 個の単項式である。</p>
            </ContentBox>

            <p className="leading-relaxed">3次の単項式を、指数の分布に従って三角形に並べると、個数が三角数になる理由も目で見えます。</p>

            <Figure label="Figure 1.2-1" caption={<><InlineMath math="S(V)_3" />（<InlineMath math="\dim V = 3" />）の基底。10個の単項式は指数に応じて三角形に並ぶ</>}>
                <Fig4142 />
            </Figure>

            <p className="leading-relaxed">ここまでの同型は、基底の選び方に依存しています。基底を取り替えると、変数の一次変換が起こります。しかし <InlineMath math="S(V)" /> 自体は基底によらないので、座標変換に左右されない議論をしたいときには <InlineMath math="S(V)" /> を使うのが便利です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数付き構造と多項式関数</h2>

            <p className="leading-relaxed">対称代数、テンソル代数、外積代数には、次数で分解できるという共通の特徴があります。これに名前を付けておきます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (次数付き代数)">
                <p><InlineMath math="K" />-代数 <InlineMath math="A" /> が部分空間の直和</p>
                <BlockMath math="A = \bigoplus_{k \geq 0} A_k" />
                <p className="mt-2">に分解し、すべての <InlineMath math="k, l" /> で <InlineMath math="A_k A_l \subset A_{k+l}" /> を満たすとき、<InlineMath math="A" /> を<b>次数付き代数</b>（graded algebra）という。<InlineMath math="A_k" /> の元を <InlineMath math="k" /> 次の<b>斉次元</b>（homogeneous element）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (次数付き代数の例)">
                <p><InlineMath math="S(V)" />、<InlineMath math="T(V)" />、<InlineMath math="\Lambda(V)" /> は、それぞれ <InlineMath math="S(V)_k" />、<InlineMath math="V^{\otimes k}" />、<InlineMath math="\Lambda^k V" /> を <InlineMath math="k" /> 次の部分とする次数付き代数である。多項式環は、全次数 <InlineMath math="k" /> の斉次多項式の空間を <InlineMath math="k" /> 次の部分とする次数付き代数であり、上の同型は次数を保つ。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、対称代数と「関数」の関係を述べます。双対空間の対称代数 <InlineMath math="S(V^*)" /> の元は、<InlineMath math="V" /> 上の多項式関数とみなせます。<InlineMath math="\varphi_1 \cdots \varphi_k" /> に、関数 <InlineMath math="v \mapsto \varphi_1(v) \cdots \varphi_k(v)" /> を対応させるのです。この対応が代数準同型になることは、関数全体の可換代数に普遍性を使えば分かります。問題は、異なる元が異なる関数を与えるかどうかです。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (多項式関数との同一視)">
                <p><InlineMath math="K" /> が無限体で <InlineMath math="\dim V = n" /> ならば、<InlineMath math="S(V^*)" /> から <InlineMath math="V" /> 上の <InlineMath math="K" /> 値関数全体への自然な代数準同型は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理により、<InlineMath math="0" /> でない多項式 <InlineMath math="f \in K[x_1, \ldots, x_n]" /> が、ある点で <InlineMath math="0" /> でない値をとることを示せばよい。<InlineMath math="n" /> に関する帰納法を使う。</p>
                <p className="mt-2"><InlineMath math="n = 1" /> のとき、<InlineMath math="0" /> でない <InlineMath math="d" /> 次多項式の根は高々 <InlineMath math="d" /> 個であり、<InlineMath math="K" /> は無限だから根でない点がある。<InlineMath math="n \geq 2" /> のとき、<InlineMath math="\displaystyle f = \sum_{j} g_j x_n^j" />（<InlineMath math="g_j \in K[x_1, \ldots, x_{n-1}]" />）と書くと、ある <InlineMath math="g_j" /> は <InlineMath math="0" /> でない。帰納法の仮定で <InlineMath math="g_j(a) \neq 0" /> となる点 <InlineMath math="a" /> がある。<InlineMath math="f(a, x_n)" /> は <InlineMath math="0" /> でない 1 変数多項式なので、<InlineMath math="n = 1" /> の場合から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限体では、この命題は成り立ちません。2元体 <InlineMath math="\mathbb{F}_2" /> 上では、<InlineMath math="x^2 - x" /> は多項式としては <InlineMath math="0" /> でないのに、どの点でも値が <InlineMath math="0" /> になります。対称代数は「式」の代数であって、「関数」の代数とは区別して考える必要があります。</p>

            <ContentBox type="remark" title="座標によらない多項式">
                <p>線形代数の二次形式は、座標を使うと <InlineMath math="2" /> 次の斉次多項式でした。この節の言葉では、それは <InlineMath math="S(V^*)_2" /> の元にほかなりません。高次の斉次式も <InlineMath math="S(V^*)_k" /> の元として扱えるので、行列の場合と同じく、座標変換の影響を線形写像 <InlineMath math="S(g)" /> の作用としてまとめて記述できます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、対称代数の元の書き方と次数ごとの大きさが分かりました。次の節では、多項式環への置換の作用を考えます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基底を選ぶと <InlineMath math="S(V) \cong K[x_1, \ldots, x_n]" /> であり、次数が保たれる。</li>
                    <li><InlineMath math="S(V)_k" /> の基底は <InlineMath math="k" /> 次の単項式で、次元は <InlineMath math="\displaystyle \binom{n+k-1}{k}" /> である。</li>
                    <li><InlineMath math="A_k A_l \subset A_{k+l}" /> を満たす直和分解をもつ代数を次数付き代数という。</li>
                    <li><InlineMath math="K" /> が無限体ならば、<InlineMath math="S(V^*)" /> は <InlineMath math="V" /> 上の多項式関数の代数とみなせる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
