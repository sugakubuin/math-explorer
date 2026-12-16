import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421y } from '../figures/Figures';

export default function OmegaStableTheories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">安定な理論の中でも、型がもっとも少ないのが <InlineMath math="\aleph_0" /> 安定な理論です。可算な集合の上の型が可算個しかないので、定義される集合を細かく切り分けていくと、必ず有限回で行き止まりになります。</p>

            <p className="leading-relaxed">この行き止まりまでの深さを順序数で測ったものが、モーリー階数です。代数的多様体の次元の一般化で、ベクトル空間の次元のような議論を可能にします。以下、<InlineMath math="T" /> は可算な言語の完全な理論で無限モデルをもつとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オメガ安定性とモーリー階数</h2>

            <p className="leading-relaxed">まず用語を定め、次に階数を定義します。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (オメガ安定性)">
                <p><InlineMath math="T" /> が <InlineMath math="\aleph_0" /> 安定であるとき、<b><InlineMath math="\omega" /> 安定</b>（<InlineMath math="\omega" />-stable）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (代数閉体とベクトル空間)">
                <p><InlineMath math="\mathrm{ACF}_p" /> は、体の上の1型が最小多項式と超越型だけなので <InlineMath math="\omega" /> 安定である。有理数体の上の零でないベクトル空間の理論も <InlineMath math="\omega" /> 安定である。DLO は <InlineMath math="\omega" /> 安定でない。</p>
            </ContentBox>

            <p className="leading-relaxed">型の少ない理論では、定義される集合を順序数で測れます。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (モーリー階数)">
                <p><InlineMath math="\mathcal{M}" /> を <InlineMath math="\aleph_0" /> 飽和なモデル、<InlineMath math="\varphi(x)" /> を <InlineMath math="M" /> の元を使う式とする。<InlineMath math="\mathrm{RM}(\varphi)" /> を次の条件で定める。<InlineMath math="\varphi" /> が満たせるなら <InlineMath math="\mathrm{RM} \geq 0" /> である。順序数 <InlineMath math="\alpha" /> に対し、<InlineMath math="\varphi" /> を含意し、互いに両立しない式 <InlineMath math="\psi_i" />（<InlineMath math="i \in \mathbb{N}" />）で <InlineMath math="\mathrm{RM}(\psi_i) \geq \alpha" /> となるものがあるなら <InlineMath math="\mathrm{RM} \geq \alpha + 1" /> である。極限順序数では、手前のすべてで成り立つことと定める。<InlineMath math="\mathrm{RM} \geq \alpha" /> となる最大の <InlineMath math="\alpha" /> を<b>モーリー階数</b>（Morley rank）といい、最大がなければ <InlineMath math="\infty" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (代数閉体の階数)">
                <p><InlineMath math="\mathrm{ACF}_p" /> で、有限集合を定義する式は階数 <InlineMath math="0" /> である。<InlineMath math="x = x" /> は無限個の点に分けられ、それぞれ階数 <InlineMath math="0" /> なので階数は <InlineMath math="1" /> 以上である。無限の定義可能集合は補集合が有限なので、互いに素な無限集合は2つとれない。よって <InlineMath math="\mathrm{RM}(x = x) = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">階数の定義は、飽和モデルの選び方によりません。型が同じパラメータは、同じ階数を与えます。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (階数の不変性)">
                <p><InlineMath math="\aleph_0" /> 飽和なモデル <InlineMath math="\mathcal{M}, \mathcal{N}" /> と、型の等しいパラメータ <InlineMath math="\bar{a} \in M^k" />、<InlineMath math="\bar{b} \in N^k" /> について、<InlineMath math="\mathrm{RM}^{\mathcal{M}}(\varphi(x, \bar{a})) = \mathrm{RM}^{\mathcal{N}}(\varphi(x, \bar{b}))" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{RM} \geq \alpha" /> が一方で成り立てば他方でも成り立つことを <InlineMath math="\alpha" /> の帰納法で示す。<InlineMath math="0" /> と極限は明らかである。<InlineMath math="\alpha + 1" /> の場合、<InlineMath math="\mathcal{M}" /> で式 <InlineMath math="\psi_i(x, \bar{c}_i)" /> をとる。<InlineMath math="\mathcal{N}" /> は <InlineMath math="\aleph_0" /> 飽和なので、<InlineMath math="\bar{b}" /> と先に移した <InlineMath math="\bar{d}_0, \dots, \bar{d}_{i-1}" /> の上で、<InlineMath math="\bar{c}_i" /> の型を実現する <InlineMath math="\bar{d}_i" /> が順にとれる。帰納法の仮定により <InlineMath math="\psi_i(x, \bar{d}_i)" /> の階数も <InlineMath math="\alpha" /> 以上で、互いに両立せず、<InlineMath math="\varphi(x, \bar{b})" /> を含意する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">階数がパラメータの型にしかよらないことを、有限集合の場合で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-3 (有限集合の不変性)">
                <p><InlineMath math="\mathrm{ACF}_0" /> で、<InlineMath math="\varphi(x, a) = (x^2 = a)" /> の階数は <InlineMath math="a" /> によらず <InlineMath math="0" /> である。解が有限個であることは、<InlineMath math="a" /> の型で決まるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">階数がいつも順序数になることは、オメガ安定性そのものです。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (オメガ安定性の特徴づけ)">
                <p>次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="T" /> は <InlineMath math="\omega" /> 安定である。</p>
                <p className="mt-2">(2) すべての式の <InlineMath math="\mathrm{RM}" /> は順序数であり、<InlineMath math="\infty" /> でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) でないとする。階数の不変性により、階数は式とパラメータの型だけで決まるので、とりうる順序数は有界である。よって、階数が十分大きい順序数より大きい式は <InlineMath math="\infty" /> である。<InlineMath math="\mathrm{RM}(\varphi) = \infty" /> なら、互いに両立しない <InlineMath math="\psi_1, \psi_2" /> で、どちらも <InlineMath math="\varphi" /> を含意し階数 <InlineMath math="\infty" /> のものがとれる。繰り返すと二分木ができる。現れるパラメータは可算個で、異なる枝は異なる型に含まれるので、可算な集合上に非可算個の型があり、(1) でない。</p>
                <p className="mt-2">(1) でないとする。可算な <InlineMath math="A" /> で <InlineMath math="S_1(A)" /> が非可算とする。非可算個の型を含む式 <InlineMath math="\varphi" /> は、非可算個の型を含む2つの両立しない式に分かれる。そうでなければ、分割して捨てる側の型が可算個ずつで合計可算個となるからである。よって二分木ができる。二分木の節の中に、順序数の階数を持つものがあれば、最小の階数 <InlineMath math="\alpha" /> の節がある。その節の下には、両立しない子孫が無限個（左に下りては右に分かれる）あり、それぞれ階数は <InlineMath math="\alpha" /> 以上なので、節の階数は <InlineMath math="\alpha + 1" /> 以上になり矛盾する。よって (2) でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">階数の帰結</h2>

            <p className="leading-relaxed">階数が <InlineMath math="\alpha" /> の式には、互いに素な階数 <InlineMath math="\alpha" /> の式に分ける個数に上限があります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (次数と型)">
                <p><InlineMath math="T" /> が <InlineMath math="\omega" /> 安定とする。階数 <InlineMath math="\alpha" /> の式 <InlineMath math="\varphi" /> を、互いに両立しない階数 <InlineMath math="\alpha" /> の式に分ける個数には最大値 <InlineMath math="d" />（<b>モーリー次数</b>）がある。さらに、<InlineMath math="A" /> 上の型 <InlineMath math="p" /> に対し、<InlineMath math="(\mathrm{RM}, d)" /> が最小の <InlineMath math="\varphi \in p" /> をとると、<InlineMath math="p" /> は次の式で決まる。</p>
                <BlockMath math="p = \{ \psi : \mathrm{RM}(\varphi \land \neg \psi) \lt \alpha \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、階数の定義の帰納法と鳩の巣原理により、<InlineMath math="\mathrm{RM}(\varphi_1 \lor \varphi_2)" /> は2つの階数の大きいほうに等しい。分割の個数に上限がないとする。どの <InlineMath math="n" /> でも <InlineMath math="n" /> 個に分けられる式は、2つの階数 <InlineMath math="\alpha" /> の式に分けると、少なくとも一方がまた同じ性質をもつ。これを繰り返すと、両立しない階数 <InlineMath math="\alpha" /> の式の無限列が取り出せ、<InlineMath math="\mathrm{RM}(\varphi) \geq \alpha + 1" /> になる。次に、<InlineMath math="\psi \in p" /> なら <InlineMath math="\varphi \land \psi \in p" /> なので、最小性から <InlineMath math="(\mathrm{RM}, d)" /> は <InlineMath math="\varphi" /> と一致し、<InlineMath math="\mathrm{RM}(\varphi \land \neg \psi) \lt \alpha" /> となる。<InlineMath math="\psi \notin p" /> なら <InlineMath math="\neg \psi \in p" /> なので、同じ理由で <InlineMath math="\mathrm{RM}(\varphi \land \neg \psi) = \alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">式と型の対応を数えるだけで、次の系が得られます。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (すべての基数での安定性)">
                <p><InlineMath math="\omega" /> 安定な理論は、すべての無限基数 <InlineMath math="\lambda" /> で安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前の命題により、<InlineMath math="A" /> 上の型は、ある式 <InlineMath math="\varphi" /> で決まる。<InlineMath math="|A| \leq \lambda" /> なら、<InlineMath math="A" /> の元を使う式は <InlineMath math="\lambda" /> 個なので、型は <InlineMath math="\lambda" /> 個以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">式の階数と次数が型を区別する様子を見ます。</p>

            <ContentBox type="example" title="Example 5.4-4 (代数閉体の型の個数)">
                <p><InlineMath math="\mathrm{ACF}_p" /> で体 <InlineMath math="K" /> 上の超越型は、式 <InlineMath math="x = x" />（階数 <InlineMath math="1" />、次数 <InlineMath math="1" />）で決まる。代数的な型は、最小多項式の式（階数 <InlineMath math="0" />、次数は相異なる根の個数）で決まる。</p>
            </ContentBox>

            <p className="leading-relaxed">素モデルは、一般には存在しないことがありますが、<InlineMath math="\omega" /> 安定な理論では任意の集合の上に作れます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (素モデルの存在)">
                <p><InlineMath math="T" /> が <InlineMath math="\omega" /> 安定で、<InlineMath math="A" /> がモデル <InlineMath math="\mathcal{M}" /> の部分集合とする。<InlineMath math="A" /> を含み、どの有限組の <InlineMath math="A" /> 上の型も孤立し、大きさが <InlineMath math="|A| + \aleph_0" /> 以下の <InlineMath math="\mathcal{N} \preceq \mathcal{M}" /> がある。この <InlineMath math="\mathcal{N}" /> を <InlineMath math="A" /> 上の<b>素モデル</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="A" /> の元を使う満たせる式は、孤立型を含む。そうでなければ、その式を両立しない2つの満たせる式に次々に分けられ、二分木ができて、使う可算個のパラメータの上に非可算個の型が生じ、<InlineMath math="\omega" /> 安定に反する。</p>
                <p className="mt-2"><InlineMath math="\mathcal{M}" /> の元を超限的に足していく。式を <InlineMath math="\omega" /> 段に分けて順に処理すれば、足す元は <InlineMath math="|A| + \aleph_0" /> 個で済む。すでに足した <InlineMath math="E" /> と <InlineMath math="A" /> に対し、<InlineMath math="A \cup E" /> の元を使う式で <InlineMath math="\mathcal{M}" /> では満たせるが <InlineMath math="A \cup E" /> の中に証人がないものがあれば、その式を満たす、<InlineMath math="A \cup E" /> 上で孤立型をもつ元を1つ足す。尽きたときの <InlineMath math="N = A \cup E" /> はタルスキ＝ヴォートの判定法により初等部分モデルである。有限組の型が <InlineMath math="A" /> 上で孤立することは、各元の孤立式に現れる有限個の先行元を加えた有限集合を順に扱い、「<InlineMath math="b" /> が <InlineMath math="A" /> 上で、<InlineMath math="c" /> が <InlineMath math="Ab" /> 上で孤立すれば <InlineMath math="(b, c)" /> は <InlineMath math="A" /> 上で孤立する」ことを繰り返して得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">体の場合、素モデルは代数閉包という既知の対象になります。</p>

            <ContentBox type="example" title="Example 5.4-5 (代数閉体の素モデル)">
                <p><InlineMath math="\mathrm{ACF}" /> で、部分体 <InlineMath math="A" /> の上の素モデルは、<InlineMath math="A" /> の代数閉包である。代数的な元の型は最小多項式で孤立し、それだけで代数閉体になるからである。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>二分木。両立しない式に無限に分けられると、可算個のパラメータ上に非可算個の型ができる</>}>
                <Fig421y />
            </Figure>

            <ContentBox type="remark" title="次元の理論">
                <p>代数閉体では、定義可能集合のモーリー階数は、代数多様体の次元と一致します。<InlineMath math="\omega" /> 安定な群や体については、代数群に似た構造定理が成り立つことが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">モーリー階数は、次の節の圏性定理の中心にあります。最小の階数と次数の式を使うことで、型が決まり、識別不能な列が作れるからです。代数閉体の超越元の列を一般化した構成です。</p>

            <p className="leading-relaxed">階数の計算は具体例で確かめると感覚がつかめます。</p>

            <p className="leading-relaxed">階数の理論は、次の節の圏性定理を支えます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モーリー階数は、両立しない式に分けられる深さを順序数で測る。</li>
                    <li><InlineMath math="\omega" /> 安定であることは、すべての式の階数が順序数であることと同値である。</li>
                    <li><InlineMath math="\omega" /> 安定な理論は、すべての基数で安定で、任意の集合の上に素モデルをもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
