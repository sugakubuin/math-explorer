import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4143 } from '../figures/Figures';

export default function Content4_14_1_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">対称代数は <InlineMath math="x \otimes y - y \otimes x" /> を <InlineMath math="0" /> にして作りました。多重線形代数学の外積代数は、<InlineMath math="v \otimes v" /> を <InlineMath math="0" /> にして作った代数 <InlineMath math="\Lambda(V) = T(V)/I" /> でした。割る元を取り替えるだけで、可換な代数と、符号を伴って入れ替わる代数という、対照的な二つの世界が現れます。</p>

            <p className="leading-relaxed">この節では両者を並べて比べます。比較の軸は三つです。第1に、どんな準同型を受け付けるかという普遍性。第2に、基底と次元。第3に、テンソル空間の中の部分空間として実現できるかという点です。この対比は、次の章でクリフォード代数を理解するときの土台にもなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性と基底の比較</h2>

            <p className="leading-relaxed">対称代数の普遍性は、行き先の可換性を条件にしていました。外積代数では、条件は「<InlineMath math="V" /> の像の2乗が <InlineMath math="0" />」になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (外積代数の普遍性)">
                <p><InlineMath math="A" /> を <InlineMath math="K" />-代数とし、線形写像 <InlineMath math="f : V \to A" /> がすべての <InlineMath math="v \in V" /> で <InlineMath math="f(v)^2 = 0" /> を満たすとする。このとき <InlineMath math="f" /> を延長する代数準同型 <InlineMath math="\Lambda(V) \to A" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を延長する <InlineMath math="\tilde{f} : T(V) \to A" /> をとる。<InlineMath math="\tilde{f}(v \otimes v) = f(v)^2 = 0" /> だから、<InlineMath math="\ker \tilde{f}" /> はイデアル <InlineMath math="I" /> を含む。よって <InlineMath math="\tilde{f}" /> は <InlineMath math="\Lambda(V) \to A" /> を誘導する。<InlineMath math="\Lambda(V)" /> は <InlineMath math="V" /> で生成されるので、一意的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="S(V)" /> では <InlineMath math="A" /> が可換であれば <InlineMath math="f" /> に条件はありませんでした。一方 <InlineMath math="\Lambda(V)" /> では、<InlineMath math="A" /> は何でもよい代わりに、<InlineMath math="f" /> の像に条件が付きます。二つの代数の違いを、低い次元で確かめてみます。</p>

            <ContentBox type="example" title="Example 1.4-1 (2次元での比較)">
                <p><InlineMath math="V = K e_1 \oplus K e_2" /> とし、<InlineMath math="u = a e_1 + b e_2" />、<InlineMath math="v = c e_1 + d e_2" /> とする。<InlineMath math="S(V)" /> では</p>
                <BlockMath math="u v = ac \, e_1^2 + (ad + bc) \, e_1 e_2 + bd \, e_2^2" />
                <p className="mt-2">であり、<InlineMath math="\Lambda(V)" /> では</p>
                <BlockMath math="u \wedge v = (ad - bc) \, e_1 \wedge e_2" />
                <p className="mt-2">である。交差する係数は、前者では和、後者では行列式の形になる。</p>
            </ContentBox>

            <p className="leading-relaxed">次元についても対照的です。<InlineMath math="S(V)_k" /> の次元は <InlineMath math="\displaystyle \binom{n+k-1}{k}" /> で、次数とともに増え続けます。<InlineMath math="\Lambda^k V" /> の次元は <InlineMath math="\displaystyle \binom{n}{k}" /> で、<InlineMath math="k > n" /> では <InlineMath math="0" /> になります。したがって <InlineMath math="S(V)" /> は（<InlineMath math="V \neq 0" /> ならば）無限次元、<InlineMath math="\Lambda(V)" /> は <InlineMath math="2^n" /> 次元です。2次の場合を、添字の組の図で比べると、違いは対角成分を含むかどうかだと分かります。</p>

            <Figure label="Figure 1.4-1" caption={<>2次の基底に対応する添字の組（<InlineMath math="n = 3" />）。左は <InlineMath math="S(V)_2" />（<InlineMath math="i \leq j" />）、右は <InlineMath math="\Lambda^2 V" />（<InlineMath math="i < j" />）</>}>
                <Fig4143 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称テンソルとの関係</h2>

            <p className="leading-relaxed">多重線形代数学では、<InlineMath math="V^{\otimes k}" /> の中の対称テンソルの空間を <InlineMath math="S^k(V)" /> と書きました。これは <InlineMath math="V^{\otimes k}" /> の部分空間であり、商として定義した対称冪 <InlineMath math="S(V)_k" /> とは、定義の上では別のものです。標数が <InlineMath math="0" /> の体では、両者を自然に同一視できます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (対称冪と対称テンソル)">
                <p><InlineMath math="K" /> の標数が <InlineMath math="0" /> ならば、射影 <InlineMath math="\pi : V^{\otimes k} \to S(V)_k" /> の制限は、同型</p>
                <BlockMath math="S^k(V) \cong S(V)_k" />
                <p className="mt-2">を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J \cap V^{\otimes k}" /> は、純粋テンソル <InlineMath math="t" /> と互換による像の差 <InlineMath math="t - \tau \cdot t" /> で張られる。対称化作用素は <InlineMath math="\mathrm{Sym}(\tau \cdot t) = \mathrm{Sym}(t)" /> を満たすので、この部分空間上で <InlineMath math="0" /> である。よって <InlineMath math="\mathrm{Sym}" /> は線形写像 <InlineMath math="\psi : S(V)_k \to S^k(V)" /> を誘導する。</p>
                <p className="mt-2"><InlineMath math="t \in S^k(V)" /> ならば <InlineMath math="\psi(\pi t) = \mathrm{Sym}(t) = t" /> である。また <InlineMath math="S(V)" /> は可換なので <InlineMath math="\pi(\sigma \cdot t) = \pi(t)" /> であり、任意の <InlineMath math="t" /> で <InlineMath math="\pi(\mathrm{Sym}\, t) = \pi(t)" /> となる。すなわち <InlineMath math="\pi \circ \psi = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で使ったのは、<InlineMath math="k!" /> で割れることだけです。したがって標数が <InlineMath math="k" /> より大きい場合にも、同じ結論が成り立ちます。逆に、標数が小さいと同一視は壊れます。</p>

            <ContentBox type="example" title="Example 1.4-2 (標数2では同型にならない)">
                <p><InlineMath math="K = \mathbb{F}_2" />、<InlineMath math="\dim V = 2" /> とする。テンソル</p>
                <BlockMath math="t = e_1 \otimes e_2 + e_2 \otimes e_1" />
                <p className="mt-2">は対称テンソルで、<InlineMath math="0" /> でない。しかし <InlineMath math="S(V)" /> では</p>
                <BlockMath math="\pi(t) = 2 e_1 e_2 = 0" />
                <p className="mt-2">となる。よって <InlineMath math="\pi" /> の <InlineMath math="S^2(V)" /> への制限は単射でない。</p>
            </ContentBox>

            <p className="leading-relaxed">同じことは外積の側にもあります。標数が <InlineMath math="0" /> ならば、交代テンソルの空間は外積空間と同一視できますが、定義としては商の <InlineMath math="\Lambda^k V" /> を使うほうが、どの体でも通用します。商で定義すると普遍性がそのまま成り立つ、という点が、二つの代数に共通する利点です。</p>

            <ContentBox type="remark" title="可換と超可換">
                <p>外積代数の次数付き可換性 <InlineMath math="\omega \wedge \eta = (-1)^{kl} \eta \wedge \omega" /> は、「奇数次の元どうしを入れ替えると符号が変わる」という規則です。偶数次と奇数次の区別をもつ代数で、この規則に従うものを超可換代数（supercommutative algebra）といいます。対称代数は通常の意味で可換、外積代数は超の意味で可換というわけです。この符号の規則は、第4章でホップ代数を考えるときにも現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、対称代数と外積代数の違いと共通点が出そろいました。次の章では、外積代数の関係式を二次形式の分だけずらした代数を調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="S(V)" /> は可換代数に対して、<InlineMath math="\Lambda(V)" /> は像の2乗が <InlineMath math="0" /> の写像に対して普遍性をもつ。</li>
                    <li><InlineMath math="\dim S(V)_k = \binom{n+k-1}{k}" />、<InlineMath math="\dim \Lambda^k V = \binom{n}{k}" /> であり、<InlineMath math="\Lambda(V)" /> は <InlineMath math="2^n" /> 次元である。</li>
                    <li>標数 <InlineMath math="0" /> では、対称テンソルの空間 <InlineMath math="S^k(V)" /> と対称冪 <InlineMath math="S(V)_k" /> が同型になる。</li>
                    <li>小さい標数では同型が壊れるため、定義には商を使うのが自然である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
