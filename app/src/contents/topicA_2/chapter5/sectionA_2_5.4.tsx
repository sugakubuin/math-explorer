import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_4_1 } from '../figures/Figures';

export default function InfiniteRamseyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ラムゼーの定理は、頂点が無限にある場合にも成り立ちます。正の整数全体を頂点とし、2つの整数のすべての組を赤か青で塗ると、どの2つを選んでも同じ色で結ばれている無限集合が必ず存在します。有限の場合の主張が「十分大きければ」という量的な形をしていたのに対し、無限の場合の主張は数をまったく含まない、すっきりした形になります。</p>

            <p className="leading-relaxed">この節では、まず無限ラムゼーの定理を、無限集合を有限個に分けるとどれかが無限集合になるという「無限の鳩の巣原理」から証明します。次に、木についてのケーニヒの無限補題を証明し、それを使って無限の定理から有限の定理を導きます。無限の世界の結果から有限の世界の結果を引き出すこの論法は、コンパクト性と呼ばれる考え方の典型例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限ラムゼーの定理</h2>

            <p className="leading-relaxed">頂点が無限にある完全グラフの辺は、頂点の集合の2元部分集合です。有限の場合と同じく、これを赤と青で塗り分けます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (無限集合の2元部分集合の塗り分け)">
                <p>無限集合 <InlineMath math="A" /> の2元部分集合のそれぞれに赤か青を割り当てることを、<InlineMath math="A" /> の2元部分集合の <b>2色塗り分け</b>という。<InlineMath math="H \subset A" /> の2元部分集合がすべて赤のとき、<InlineMath math="H" /> を <b>赤い単色部分集合</b>という。青も同様である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (和の偶奇による塗り分け)">
                <p>正の整数全体 <InlineMath math="\mathbb{N}" /> の2元部分集合 <InlineMath math="\{i, j\}" /> を、<InlineMath math="i + j" /> が偶数なら赤、奇数なら青で塗る。偶数どうしの和は偶数なので、偶数全体は赤い単色部分集合で、無限集合である。奇数全体も赤い単色部分集合である。一方、3つの整数のうち2つは偶奇が同じなので、青い単色部分集合は2元以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限の鳩の巣原理は、「箱の数よりものが多ければ、2個以上入った箱がある」というものでした。無限の場合には、「無限個のものを有限個の箱に入れれば、無限個入った箱がある」となります。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (無限の鳩の巣原理)">
                <p>無限集合 <InlineMath math="A" /> を有限個の部分集合 <InlineMath math="A_1, \ldots, A_k" /> の和集合として表すと、少なくとも1つの <InlineMath math="A_i" /> は無限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての <InlineMath math="A_i" /> が有限集合なら、<InlineMath math="|A| \le |A_1| + \cdots + |A_k|" /> となり、<InlineMath math="A" /> は有限集合になって仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題は有限の鳩の巣原理の無限版で、無限ラムゼーの定理の証明で何度も使います。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (無限ラムゼーの定理)">
                <p>無限集合 <InlineMath math="A" /> の2元部分集合をどのように2色で塗り分けても、無限の単色部分集合が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_0 = A" /> とし、次の手順を <InlineMath math="i = 1, 2, \ldots" /> とくり返す。無限集合 <InlineMath math="A_{i-1}" /> から元 <InlineMath math="a_i" /> を1つ選ぶ。<InlineMath math="A_{i-1} \setminus \{a_i\}" /> を、<InlineMath math="a_i" /> と赤で結ばれる元の集合と、青で結ばれる元の集合に分ける。Lemma 5.4-1 より少なくとも一方は無限集合なので、それを <InlineMath math="A_i" />、その色を <InlineMath math="c_i" /> とする。</p>
                <p className="mt-2"><InlineMath math="i < j" /> なら <InlineMath math="a_j \in A_{j-1} \subset A_i" /> なので、<InlineMath math="a_i" /> と <InlineMath math="a_j" /> は異なり、<InlineMath math="\{a_i, a_j\}" /> の色は <InlineMath math="c_i" /> である。正の整数全体を <InlineMath math="c_i" /> が赤である <InlineMath math="i" /> と青である <InlineMath math="i" /> に分けると、Lemma 5.4-1 より一方は無限集合である。それが赤なら、<InlineMath math="c_i" /> が赤である <InlineMath math="i" /> についての <InlineMath math="a_i" /> の全体は、無限の赤い単色部分集合である。青でも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">無限ラムゼーの定理は、解析学で使われる事実を組合せ論的に示すことにも使えます。</p>

            <ContentBox type="example" title="Example 5.4-2 (単調な部分列)">
                <p>実数の無限列 <InlineMath math="x_1, x_2, \ldots" /> は、単調な無限部分列をもつ。実際、<InlineMath math="i < j" /> のとき、<InlineMath math="\{i, j\}" /> を <InlineMath math="x_i \le x_j" /> なら赤、<InlineMath math="x_i > x_j" /> なら青で塗る。無限ラムゼーの定理より無限の単色部分集合 <InlineMath math="\{i_1 < i_2 < \cdots\}" /> がある。赤なら <InlineMath math="x_{i_1} \le x_{i_2} \le \cdots" /> で、青なら <InlineMath math="x_{i_1} > x_{i_2} > \cdots" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">例の結果は、微分積分学でボルツァーノ＝ワイエルシュトラスの定理（有界な数列は収束する部分列をもつ）を示すときの、鍵となる事実です。単調で有界な数列は収束するからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ケーニヒの無限補題との関係</h2>

            <p className="leading-relaxed">無限の定理から有限の定理を導くには、有限の塗り分けを少しずつ大きくしていった全体を、1本の「木」として眺めます。各段に有限個の頂点がある無限に深い木には、必ず無限に続く枝がある、というのがケーニヒの補題です。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (層をもつ木と無限の枝)">
                <p>空でない有限集合の列 <InlineMath math="T_0, T_1, T_2, \ldots" />（<InlineMath math="T_0" /> は1元からなる）と、写像の列 <InlineMath math="p_n \colon T_n \to T_{n-1}" />（<InlineMath math="n \ge 1" />）の組を、<b>層をもつ木</b>という。<InlineMath math="T_n" /> を第 <InlineMath math="n" /> 層、<InlineMath math="T_0" /> の元を <b>根（ね）</b>といい、<InlineMath math="p_n(w) = v" /> のとき <InlineMath math="w" /> を <InlineMath math="v" /> の <b>子</b>という。</p>
                <p className="mt-2"><InlineMath math="v \in T_m" /> から子をたどって到達できる元（<InlineMath math="v" /> 自身を含む）を、<InlineMath math="v" /> の <b>子孫</b>という。<InlineMath math="v_n \in T_n" /> の列 <InlineMath math="v_0, v_1, v_2, \ldots" /> で、すべての <InlineMath math="n \ge 1" /> で次をみたすものを <b>無限の枝</b>という。</p>
                <BlockMath math="p_n(v_n) = v_{n-1}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.4-3 (<InlineMath math="11" /> を含まない列の木)</span>}>
                <p><InlineMath math="T_n" /> を、<InlineMath math="1" /> が2つ続かない長さ <InlineMath math="n" /> の <InlineMath math="0, 1" /> の列の集合とする（<InlineMath math="T_0" /> は空の列だけ）。<InlineMath math="p_n" /> を最後の文字を消す写像とすると、層をもつ木になる。<InlineMath math="T_1 = \{0, 1\}" />、<InlineMath math="T_2 = \{00, 01, 10\}" />、<InlineMath math="T_3 = \{000, 001, 010, 100, 101\}" /> である。<InlineMath math="0, 01, 010, 0101, \ldots" /> は無限の枝である。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>Example 5.4-3 の木の第3層まで。太線は無限の枝 <InlineMath math="0, 01, 010, \ldots" /> の始まり</>}>
                <Fig5_4_1 />
            </Figure>

            <p className="leading-relaxed">図の各層の元の個数は <InlineMath math="1, 2, 3, 5" /> で、フィボナッチ数になっています。どの層も空でないので、根は無限に多くの子孫をもちます。そこから枝を選んでいく方法を述べたのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ケーニヒの無限補題)">
                <p>層をもつ木には、無限の枝が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各層は空でなく、第 <InlineMath math="n" /> 層の元はすべて根の子孫なので、根 <InlineMath math="v_0" /> は無限に多くの子孫をもつ。<InlineMath math="v_n \in T_n" /> が無限に多くの子孫をもつとする。<InlineMath math="v_n" /> 自身以外の子孫は、<InlineMath math="v_n" /> のいずれかの子の子孫である。子は <InlineMath math="T_{n+1}" /> の元なので有限個しかなく、Lemma 5.4-1 より、無限に多くの子孫をもつ子 <InlineMath math="v_{n+1}" /> がある。こうして選んだ <InlineMath math="v_0, v_1, v_2, \ldots" /> は無限の枝である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">無限ラムゼーの定理とケーニヒの補題を組み合わせて、有限のラムゼーの定理（Theorem 5.1-2）を導き直します。反例が無限に続くと仮定して、それを木に並べるのが要点です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (無限版から有限版を導く)">
                <p>Theorem 5.4-1 と Theorem 5.4-2 から、次が導かれる：正の整数 <InlineMath math="s, t" /> に対して、<InlineMath math="K_N" /> の辺のどの2色塗り分けにも赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> があるような <InlineMath math="N" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="N" /> がないと仮定する。<InlineMath math="T_N" /> を、<InlineMath math="[N]" /> の2元部分集合の2色塗り分けで、赤い <InlineMath math="K_s" /> も青い <InlineMath math="K_t" /> もないものの集合とする（<InlineMath math="T_0" /> は空集合の塗り分け1つ）。仮定より各 <InlineMath math="T_N" /> は空でなく、有限集合である。<InlineMath math="p_N" /> を、塗り分けを <InlineMath math="[N-1]" /> の2元部分集合に制限する写像とすると、制限しても赤い <InlineMath math="K_s" /> も青い <InlineMath math="K_t" /> も生じないので、層をもつ木になる。</p>
                <p className="mt-2">ケーニヒの補題より無限の枝 <InlineMath math="\chi_0, \chi_1, \ldots" /> がある。<InlineMath math="\{i, j\} \subset \mathbb{N}" /> の色を、<InlineMath math="N \ge \max(i, j)" /> となる <InlineMath math="\chi_N" /> での色と定めると、枝の性質より <InlineMath math="N" /> の選び方によらない。無限ラムゼーの定理より、この塗り分けには無限の単色部分集合 <InlineMath math="H" /> がある。<InlineMath math="H" /> が赤なら、<InlineMath math="H" /> の小さいほうから <InlineMath math="s" /> 個の元をとり、その最大値を <InlineMath math="N" /> とすると、<InlineMath math="\chi_N" /> は赤い <InlineMath math="K_s" /> をもち、<InlineMath math="\chi_N \in T_N" /> に反する。青でも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、<InlineMath math="N" /> がどれくらいの大きさかについて何も教えてくれません。反例がないことを、無限の対象を経由して間接的に示しているからです。Theorem 5.1-2 の帰納法の証明が具体的な上界を与えたのとは対照的です。</p>

            <ContentBox type="remark" title="コンパクト性とパリス＝ハーリントンの定理">
                <p>有限の反例が無限に続けば、無限の反例がつくれる、という論法を <b>コンパクト性（compactness）</b>による論法といいます。この論法は、ふつうの数学の論理体系の中で正しい証明です。しかし、パリスとハーリントンは1977年に、有限のラムゼーの定理を少しだけ強めた主張（単色部分集合 <InlineMath math="H" /> の大きさが <InlineMath math="H" /> の最小元以上であることも要求するもの）が、この論法を使えば証明できる一方で、自然数の基本的な公理系（ペアノ算術）だけからは証明できないことを示しました。有限の組合せ論の主張で、数理論理学的に独立なものの最初の自然な例として知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、無限の鳩の巣原理から無限ラムゼーの定理を示し、ケーニヒの無限補題を使って有限のラムゼーの定理を導き直しました。次の節では、グラフの辺ではなく整数そのものを塗り分け、等差数列が単色で現れることを主張するヴァン・デル・ワールデンの定理を学びます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限集合を有限個に分けると、どれかは無限集合である（無限の鳩の巣原理）</li>
                    <li>無限ラムゼーの定理：無限集合の2元部分集合の2色塗り分けには、無限の単色部分集合がある</li>
                    <li>ケーニヒの無限補題：各層が有限で空でない木には、無限の枝がある</li>
                    <li>2つを組み合わせると、有限のラムゼーの定理が導かれる（コンパクト性）</li>
                </ul>
            </ContentBox>
        </section>
    );
}
