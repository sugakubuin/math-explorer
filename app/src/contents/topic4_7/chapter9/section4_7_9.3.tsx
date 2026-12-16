import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IndexTheoremStatement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、アティヤ＝シンガーの指数定理の主張を述べます。まず、指数を熱核の跡で表す、マッキーン＝シンガーの公式を証明します。この公式のおかげで、指数は、時間 <InlineMath math="t" /> によらない量になり、<InlineMath math="t \to 0" /> の極限で、局所的な量の積分として表されます。この局所的な量を計算することが、指数定理の証明の核心です。ここでは、その結果と、定理の主張、および指数の位相的な帰結を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マッキーン＝シンガーの公式</h2>
            <p className="leading-relaxed">楕円型作用素 <InlineMath math="P : \Gamma(E) \to \Gamma(F)" /> に対し、<InlineMath math="P^*P" /> と <InlineMath math="PP^*" /> は、自己随伴な作用素で、固有値は、<InlineMath math="0" /> 以上です（Proposition 9.2-1 (3)）。<InlineMath math="e^{-tP^*P}" /> は、各固有空間に <InlineMath math="e^{-t\lambda}" /> 倍で作用する作用素で、固有値の増大度（ワイルの法則）から、跡 <InlineMath math="\displaystyle \mathrm{Tr}(e^{-tP^*P}) = \sum_\lambda e^{-t\lambda}\dim E_\lambda" /> が、収束します。</p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (マッキーン＝シンガーの公式)">
                <p>閉多様体上の楕円型作用素 <InlineMath math="P : \Gamma(E) \to \Gamma(F)" /> と、任意の <InlineMath math="t > 0" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{ind}(P) = \mathrm{Tr}\big(e^{-tP^*P}\big) - \mathrm{Tr}\big(e^{-tPP^*}\big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda \ge 0" /> に対し、<InlineMath math="E_\lambda = \ker(P^*P - \lambda)" />、<InlineMath math="F_\lambda = \ker(PP^* - \lambda)" /> とおく。<InlineMath math="\lambda > 0" /> のとき、<InlineMath math="P : E_\lambda \to F_\lambda" /> は、<InlineMath math="PP^*(Ps) = P(P^*Ps) = \lambda Ps" /> により、<InlineMath math="F_\lambda" /> に入り、<InlineMath math="P^*/\lambda : F_\lambda \to E_\lambda" /> が逆写像なので、同型である。したがって、<InlineMath math="\dim E_\lambda = \dim F_\lambda" /> である。<InlineMath math="\lambda = 0" /> では、<InlineMath math="E_0 = \ker P^*P = \ker P" /> （<InlineMath math="\langle P^*Ps,s\rangle = \|Ps\|^2" /> による）で、<InlineMath math="F_0 = \ker P^*" /> である。よって、次を得る。</p>
                <BlockMath math="\begin{aligned} &\mathrm{Tr}(e^{-tP^*P}) - \mathrm{Tr}(e^{-tPP^*}) \\ &\quad = \sum_{\lambda>0}e^{-t\lambda}(\dim E_\lambda - \dim F_\lambda) \\ &\qquad + (\dim E_0 - \dim F_0) \end{aligned}" />
                <p>右辺の第1項は <InlineMath math="0" /> で、第2項が <InlineMath math="\mathrm{ind}(P)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、円周上のド・ラーム作用素を見ます。</p>

            <ContentBox type="example" title="Example 9.3-1 (円周上のド・ラーム作用素)">
                <p><InlineMath math="M = S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> の <InlineMath math="D f = f'dx" /> では、<InlineMath math="D^*D = -d^2/dx^2" /> の固有値は、<InlineMath math="n^2" />（<InlineMath math="n \in \mathbb{Z}" />）で、固有切断は <InlineMath math="e^{inx}" /> である。<InlineMath math="DD^*(g\,dx) = -g''\,dx" /> も、同じ固有値 <InlineMath math="n^2" /> と固有切断 <InlineMath math="e^{inx}dx" /> をもつので、2つの跡は、<InlineMath math="\displaystyle \sum_ne^{-tn^2}" /> で等しく、差は <InlineMath math="0 = \mathrm{ind}(D)" /> である（Example 9.2-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">マッキーン＝シンガーの公式の右辺は、<InlineMath math="t" /> によらないので、<InlineMath math="t \to 0" /> で評価できます。熱核の小さな時間での展開から、次の事実が得られます。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (局所指数密度)">
                <p><InlineMath math="P^*P" /> と <InlineMath math="PP^*" /> が、ラプラス型の作用素（主シンボルが <InlineMath math="|\xi|^2" /> の定数倍）であるとき、<InlineMath math="M" /> 上の <InlineMath math="n" /> 次形式 <InlineMath math="\alpha_P" /> で、<InlineMath math="P" /> の主シンボルと、<InlineMath math="M" /> の曲率、および <InlineMath math="E,F" /> の接続の曲率から、局所的に定まるものが存在して、<InlineMath math="t \to 0" /> で、次が成り立つ。</p>
                <BlockMath math="\mathrm{Tr}(e^{-tP^*P}) - \mathrm{Tr}(e^{-tPP^*}) = \int_M\alpha_P + O(t)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>ラプラス型の作用素 <InlineMath math="L" /> の熱核 <InlineMath math="K_t(x,y)" /> は、<InlineMath math="t \to 0" /> で、対角線上で、<InlineMath math="\displaystyle K_t(x,x) \sim (4\pi t)^{-n/2}\sum_{j\ge0}t^ja_j(x)" /> と展開される。ここで <InlineMath math="a_j(x)" /> は、<InlineMath math="L" /> の係数とその微分から、局所的に定まる。<InlineMath math="\displaystyle \mathrm{Tr}(e^{-tL}) = \int_M\mathrm{tr}\,K_t(x,x)\,dx" /> である。<InlineMath math="P^*P" /> と <InlineMath math="PP^*" /> の差をとると、<InlineMath math="t^{-n/2+j}" />（<InlineMath math="j < n/2" />）の項は、Theorem 9.3-1 により <InlineMath math="t" /> によらない左辺と一致するので、<InlineMath math="0" /> である。<InlineMath math="j = n/2" /> の項が、<InlineMath math="\alpha_P" /> を与える。詳細は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アティヤ＝シンガーの指数定理</h2>
            <p className="leading-relaxed">密度 <InlineMath math="\alpha_P" /> を、各作用素について具体的に計算すると、第9.2節の位相的指数の被積分形式に一致することがわかります。これが、指数定理の主張です。</p>

            <ContentBox type="theorem" title="Theorem 9.3-2 (アティヤ＝シンガーの指数定理)">
                <p>閉多様体上の、ド・ラーム作用素、符号数作用素、ドルボー作用素（Definition 9.2-3 の3つ）に対し、解析的指数と位相的指数は一致する。</p>
                <BlockMath math="\mathrm{ind}(P) = \mathrm{ind}_{\mathrm{top}}(P)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Theorem 9.3-1 と Proposition 9.3-1 により、<InlineMath math="\displaystyle \mathrm{ind}(P) = \int_M\alpha_P" /> である。各作用素について、<InlineMath math="\alpha_P" /> を、不変式論（曲率の不変多項式の分類）と、具体的な標準モデルでの計算によって決めると、次のようになる。ド・ラーム作用素では <InlineMath math="\alpha_P = e(\nabla)" />（パティ）、符号数作用素では <InlineMath math="\alpha_P = L(\nabla)" />、ドルボー作用素では <InlineMath math="\alpha_P = \mathrm{ch}(L)\mathrm{Td}(T\Sigma)" /> のチャーン＝ウェイユ形式である。これらの計算は、長く、本書では省略する。ド・ラーム作用素については、Theorem 9.2-1 と Theorem 8.4-1 の組み合わせでも、等式が確かめられる（Example 9.2-4）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面上のドルボー作用素を見ます。</p>

            <ContentBox type="example" title="Example 9.3-2 (球面上のドルボー作用素)">
                <p><InlineMath math="S^2" /> 上の <InlineMath math="L_k" />（<InlineMath math="k \ge 0" />）では、<InlineMath math="\ker\bar\partial_{L_k}" /> は、正則切断（次数 <InlineMath math="k" /> 以下の多項式、<InlineMath math="k+1" /> 次元）で、Example 9.2-3 により <InlineMath math="\mathrm{ind}_{\mathrm{top}} = k + 1" /> なので、定理から、余核の次元は <InlineMath math="0" /> となる。<InlineMath math="k = -1" /> では、<InlineMath math="\mathrm{ind}_{\mathrm{top}} = 0" /> で、<InlineMath math="L_{-1} = \gamma" /> の正則切断は <InlineMath math="0" /> のみなので、余核も <InlineMath math="0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数の位相的な帰結</h2>
            <p className="leading-relaxed">指数が、主シンボルだけで決まることから、作用素の係数をどう変えても変わらない量が得られます。</p>

            <ContentBox type="corollary" title="Corollary 9.3-1 (低階の摂動と奇数次元)">
                <p>(1) 楕円型作用素 <InlineMath math="P" /> と、低階の作用素 <InlineMath math="Q" /> に対し、<InlineMath math="\mathrm{ind}(P + Q) = \mathrm{ind}(P)" /> である。</p>
                <p>(2) 向き付けられた閉リーマン多様体の次元 <InlineMath math="n" /> が奇数ならば、<InlineMath math="\chi(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Proposition 9.2-2 (2) である。(2) ホッジ作用素 <InlineMath math="* : \Omega^k \to \Omega^{n-k}" /> は <InlineMath math="\Delta" /> と可換なので、調和形式の空間の同型 <InlineMath math="\mathcal{H}^k \cong \mathcal{H}^{n-k}" /> を与える。Proposition 9.2-3 により <InlineMath math="b_k = b_{n-k}" /> で、<InlineMath math="n" /> が奇数ならば、<InlineMath math="k" /> と <InlineMath math="n-k" /> の偶奇が異なるので、<InlineMath math="\chi = \sum(-1)^kb_k = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、低階の摂動を見ます。</p>

            <ContentBox type="example" title="Example 9.3-3 (低階の摂動)">
                <p>ラプラシアン <InlineMath math="\Delta + V" />（<InlineMath math="V" /> は、関数や、0階の作用素）の指数は、<InlineMath math="\Delta + V" /> が自己随伴な場合に <InlineMath math="0" /> で、そうでない場合も、Corollary 9.3-1 (1) により <InlineMath math="\mathrm{ind}(\Delta) = 0" /> に等しい。<InlineMath math="S^3" /> や <InlineMath math="S^1\times S^2" /> のような奇数次元多様体では、<InlineMath math="\chi = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="一般のアティヤ＝シンガーの指数定理">
                <p>アティヤとシンガーは、一般の楕円型作用素 <InlineMath math="P" /> に対し、次の等式を証明しました。ここで <InlineMath math="[\sigma(P)] \in K(T^*M)" /> は、主シンボルの類で、<InlineMath math="\mathrm{ch}" /> は、チャーン指標、<InlineMath math="\mathrm{Td}" /> は、<InlineMath math="T^*M" /> の複素化のトッド類です。</p>
                <BlockMath math="\mathrm{ind}(P) = (-1)^n\int_{T^*M}\mathrm{ch}([\sigma(P)])\,\mathrm{Td}(T^*M\otimes\mathbb{C})" />
                <p>証明は、K理論と埋め込みを用いる方法（1963年）、熱核を用いる局所指数定理（パトディ、ギルキー、ゲッツラーほか）などがあります。本書では、具体的な作用素の場合の主張に限り、証明の概略を示しました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マッキーン＝シンガーの公式は、指数を、熱核の跡の差として、時間 <InlineMath math="t" /> によらない形で表す（Theorem 9.3-1）。</li>
                    <li><InlineMath math="t \to 0" /> の極限で、指数は局所密度の積分になり、各作用素で、特性形式に一致する（Proposition 9.3-1、Theorem 9.3-2）。</li>
                    <li>指数は主シンボルだけで決まり、奇数次元閉多様体の <InlineMath math="\chi" /> は <InlineMath math="0" /> である（Corollary 9.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
