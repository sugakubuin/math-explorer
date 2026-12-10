import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoincareDuality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉曲面のベッチ数は、<InlineMath math="b_0 = b_2 = 1" /> と、<InlineMath math="b_1" /> でした。0次元と2次元が対称であることは、偶然ではありません。ポアンカレ双対性は、向き付けられた閉 <InlineMath math="n" /> 次元多様体で、<InlineMath math="k" /> 次のコホモロジー群と、<InlineMath math="n - k" /> 次のホモロジー群が、同型になることを述べます。この同型は、基本類とのキャップ積で与えられます。本節では、キャップ積を定義して、双対性定理を述べ、その帰結として、ベッチ数の対称性と、複素射影空間のコホモロジー環を求めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キャップ積</h2>

            <p className="leading-relaxed">コホモロジー類を、ホモロジー類に作用させて、次数を下げる積が、キャップ積です。以下、係数は <InlineMath math="\mathbb{Z}" /> とします。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (キャップ積)">
                <p><InlineMath math="k \ge l" /> として、特異単体 <InlineMath math="\sigma : \Delta^k \to X" /> と、コチェイン <InlineMath math="\varphi \in C^l(X)" /> に対し、次の <InlineMath math="(k-l)" /> チェインを、<b>キャップ積（cap product）</b>という。</p>
                <BlockMath math="\sigma \cap \varphi = \varphi\bigl(\sigma|[v_0, \ldots, v_l]\bigr)\; \sigma|[v_l, \ldots, v_k]" />
                <p>線型に拡張して、<InlineMath math="\cap : C_k(X) \times C^l(X) \to C_{k-l}(X)" /> を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (キャップ積の例)">
                <p>(1) <InlineMath math="l = 0" /> のとき、<InlineMath math="\sigma \cap f = f(\sigma(e_0))\, \sigma" /> である（0次コチェイン <InlineMath math="f" /> は関数）。特に、定数関数 <InlineMath math="1" /> とのキャップ積は、恒等写像である。</p>
                <p>(2) <InlineMath math="k = l" /> のとき、<InlineMath math="\sigma \cap \varphi = \varphi(\sigma)\, \sigma(e_k)" /> で、0チェイン（点の整数倍）になる。</p>
            </ContentBox>

            <p className="leading-relaxed">キャップ積は、境界作用素と、コ境界作用素に関して、次の公式を満たします。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (キャップ積と境界作用素)">
                <p><InlineMath math="\sigma \in C_k(X)" />、<InlineMath math="\varphi \in C^l(X)" /> について、次が成り立つ。</p>
                <BlockMath math="\partial(\sigma \cap \varphi) = (-1)^l \bigl( \partial \sigma \cap \varphi - \sigma \cap \delta \varphi \bigr)" />
                <p>したがって、<InlineMath math="\cap" /> は、<InlineMath math="\cap : H_k(X) \times H^l(X) \to H_{k-l}(X)" /> を定める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異単体 <InlineMath math="\sigma : \Delta^k \to X" /> について、3つの式を展開する。まず、<InlineMath math="\displaystyle \sigma \cap \delta \varphi = \sum_{i=0}^{l+1} (-1)^i \varphi(\sigma|[v_0, \ldots, \hat{v}_i, \ldots, v_{l+1}])\, \sigma|[v_{l+1}, \ldots, v_k]" /> である。次に、<InlineMath math="\partial \sigma \cap \varphi" /> は、<InlineMath math="i \le l" /> の面からくる項 <InlineMath math="\displaystyle \sum_{i=0}^{l} (-1)^i \varphi(\sigma|[v_0, \ldots, \hat{v}_i, \ldots, v_{l+1}])\, \sigma|[v_{l+1}, \ldots, v_k]" /> と、<InlineMath math="i \ge l + 1" /> の面からくる項 <InlineMath math="\displaystyle \sum_{i=l+1}^{k} (-1)^i \varphi(\sigma|[v_0, \ldots, v_l])\, \sigma|[v_l, \ldots, \hat{v}_i, \ldots, v_k]" /> の和である。したがって、<InlineMath math="\partial \sigma \cap \varphi - \sigma \cap \delta \varphi" /> では、前者の和は、<InlineMath math="i = l + 1" /> の項を除いて打ち消し合い、残る項 <InlineMath math="(-1)^l \varphi(\sigma|[v_0, \ldots, v_l])\, \sigma|[v_{l+1}, \ldots, v_k]" /> と、後者の和だけになる。一方、<InlineMath math="\displaystyle \partial (\sigma \cap \varphi) = \varphi(\sigma|[v_0, \ldots, v_l]) \sum_{j=l}^{k} (-1)^{j-l}\, \sigma|[v_l, \ldots, \hat{v}_j, \ldots, v_k]" /> の <InlineMath math="(-1)^l" /> 倍は、<InlineMath math="j = l" /> の項と、<InlineMath math="j \ge l + 1" /> の項が、それぞれ、残った2つの部分に一致する。よって、公式を得る。コサイクル <InlineMath math="\varphi" /> とサイクル <InlineMath math="\sigma" /> に対して、<InlineMath math="\sigma \cap \varphi" /> はサイクルで、<InlineMath math="\sigma" /> がバウンダリー、または、<InlineMath math="\varphi" /> がコバウンダリーのとき、バウンダリーである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">キャップ積は、カップ積と、クロネッカー積で、次のようにつながります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (キャップ積とカップ積)">
                <p><InlineMath math="z \in H_k(X)" />、<InlineMath math="\varphi \in H^l(X)" />、<InlineMath math="\psi \in H^m(X)" />（<InlineMath math="k = l + m" />）に対し、次が成り立つ。</p>
                <BlockMath math="\langle \psi,\ z \cap \varphi \rangle = \langle \varphi \cup \psi,\ z \rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異単体 <InlineMath math="\sigma" /> について、<InlineMath math="\psi(\sigma \cap \varphi) = \varphi(\sigma|[v_0, \ldots, v_l]) \cdot \psi(\sigma|[v_l, \ldots, v_k]) = (\varphi \cup \psi)(\sigma)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ双対性とその帰結</h2>

            <p className="leading-relaxed">基本類とのキャップ積で、コホモロジー群から、ホモロジー群への準同型が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ポアンカレ双対性)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉 <InlineMath math="n" /> 次元多様体とし、<InlineMath math="[M]" /> を基本類とする。このとき、すべての <InlineMath math="k" /> で、次の準同型は、同型である。</p>
                <BlockMath math="D : H^k(M) \to H_{n-k}(M),\qquad D(\varphi) = [M] \cap \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>開集合 <InlineMath math="U \subset M" /> に対し、コンパクトな台をもつコホモロジー群 <InlineMath math="H^k_c(U)" /> と、<InlineMath math="U" /> に制限された基本類とのキャップ積による準同型 <InlineMath math="D_U : H^k_c(U) \to H_{n-k}(U)" /> を考える。<InlineMath math="M" /> がコンパクトのときは、<InlineMath math="H^k_c(M) = H^k(M)" /> で、<InlineMath math="D_M = D" /> である。次の3つの事実から、すべての開集合 <InlineMath math="U" /> で、<InlineMath math="D_U" /> が同型であることが、導かれる。</p>
                <p>(i) <InlineMath math="U \cong \mathbb{R}^n" /> のとき、<InlineMath math="H^k_c(\mathbb{R}^n) \cong H_{n-k}(\mathbb{R}^n)" /> は、ともに <InlineMath math="k = n" /> のときだけ <InlineMath math="\mathbb{Z}" /> で、<InlineMath math="D_U" /> は同型である（Lemma 7.1-1 と、<InlineMath math="\mathbb{R}^n" /> の局所ホモロジー群の計算による）。</p>
                <p>(ii) <InlineMath math="U = V \cup W" /> のとき、<InlineMath math="V, W, V \cap W" /> で <InlineMath math="D" /> が同型ならば、<InlineMath math="U" /> でも同型である。<InlineMath math="H_c^*" /> と <InlineMath math="H_*" /> の、マイヤー＝ビートリス完全系列は、<InlineMath math="D" /> と符号を除いて可換なので、五項補題（Proposition 3.3-2）による。</p>
                <p>(iii) <InlineMath math="U" /> が、開集合の増大列 <InlineMath math="U_1 \subset U_2 \subset \cdots" /> の和で、各 <InlineMath math="U_i" /> で <InlineMath math="D" /> が同型ならば、<InlineMath math="H^k_c(U) = \varinjlim H^k_c(U_i)" /> と <InlineMath math="H_{n-k}(U) = \varinjlim H_{n-k}(U_i)" /> から、<InlineMath math="U" /> でも同型である。</p>
                <p>座標近傍が可算個で、有限個の座標近傍に、帰着させて、(i)(ii)(iii) を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">双対性を、具体的な多様体で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-2 (ポアンカレ双対性の例)">
                <p>(1) 種数 <InlineMath math="g" /> の閉曲面 <InlineMath math="\Sigma_g" />：<InlineMath math="H^0 \cong H_2 = \mathbb{Z}" />、<InlineMath math="H^1 \cong H_1 = \mathbb{Z}^{2g}" />、<InlineMath math="H^2 \cong H_0 = \mathbb{Z}" /> で、Example 6.1-4 の計算と整合する。</p>
                <p>(2) <InlineMath math="k = 0" /> のとき、<InlineMath math="D(1) = [M] \cap 1 = [M]" /> で、<InlineMath math="H^0(M) = \mathbb{Z} \to H_n(M) = \mathbb{Z}[M]" /> は、同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">双対性から、ベッチ数の対称性が従います。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (ベッチ数の対称性)">
                <p>向き付けられた連結な閉 <InlineMath math="n" /> 次元多様体のホモロジー群が、有限生成ならば、次が成り立つ。</p>
                <BlockMath math="b_k = b_{n-k}" />
                <p>特に、<InlineMath math="n" /> が奇数ならば、オイラー標数は <InlineMath math="\chi_H(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_k" /> と <InlineMath math="H^k" /> は、有限生成で階数が等しい（Theorem 7.3-1 より、<InlineMath math="\mathrm{rank}\, H^k = \mathrm{rank}\, H_k" />。階数は、自由部分の階数）。Theorem 7.2-1 より、<InlineMath math="\mathrm{rank}\, H^k = \mathrm{rank}\, H_{n-k}" /> で、<InlineMath math="b_k = b_{n-k}" /> を得る。<InlineMath math="n" /> が奇数のとき、<InlineMath math="\chi_H = \sum (-1)^k b_k = \sum (-1)^{n-k} b_{n-k} = -\chi_H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホモロジー群が自由アーベル群のときは、カップ積とキャップ積から、次の非退化性が得られます。</p>

            <ContentBox type="corollary" title="Corollary 7.2-2 (カップ積の非退化性)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉 <InlineMath math="n" /> 次元多様体で、すべての <InlineMath math="H_k(M)" /> が自由アーベル群とする。このとき、カップ積と基本類のクロネッカー積が定める双線型形式は、完全対（unimodular）である。</p>
                <BlockMath math="H^k(M) \times H^{n-k}(M) \to \mathbb{Z},\qquad (a, b) \mapsto \langle a \cup b, [M] \rangle" />
                <p>すなわち、<InlineMath math="a \mapsto \langle a \cup (-), [M] \rangle" /> は、<InlineMath math="H^k(M)" /> から <InlineMath math="\mathrm{Hom}(H^{n-k}(M), \mathbb{Z})" /> への同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 7.2-2 より、<InlineMath math="\langle a \cup b, [M] \rangle = \langle b, [M] \cap a \rangle = \langle b, D(a) \rangle" /> である。Theorem 7.2-1 より、<InlineMath math="D : H^k \to H_{n-k}" /> は同型で、Proposition 6.1-3 より、<InlineMath math="H^{n-k} \to \mathrm{Hom}(H_{n-k}, \mathbb{Z})" /> も同型である。ホモロジー群が自由で有限生成なので、<InlineMath math="\mathrm{Hom}(H_{n-k}, \mathbb{Z}) \cong H_{n-k}" /> から、<InlineMath math="H^k \cong H_{n-k} \cong \mathrm{Hom}(H^{n-k}, \mathbb{Z})" /> で、これは、上の形式が定める写像と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この非退化性を使って、複素射影空間のコホモロジー環を求めます。<InlineMath math="\mathbb{C}P^n" /> は、座標近傍 <InlineMath math="\{z_i \ne 0\} \cong \mathbb{C}^n" /> をもつ <InlineMath math="2n" /> 次元の閉多様体で、<InlineMath math="H_{2n}(\mathbb{C}P^n) = \mathbb{Z}" /> なので、向き付け可能です（Example 7.1-3）。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (複素射影空間のコホモロジー環)">
                <p>次の環の同型が成り立つ。ここで、<InlineMath math="x \in H^2(\mathbb{C}P^n)" /> は生成元である。</p>
                <BlockMath math="H^*(\mathbb{C}P^n) \cong \mathbb{Z}[x] / (x^{n+1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法で、<InlineMath math="x^k" /> が <InlineMath math="H^{2k}(\mathbb{C}P^n)" /> の生成元であること（<InlineMath math="0 \le k \le n" />）を示す。<InlineMath math="n = 1" /> は、<InlineMath math="\mathbb{C}P^1 = S^2" /> による。<InlineMath math="n \ge 2" /> とし、包含 <InlineMath math="i : \mathbb{C}P^{n-1} \to \mathbb{C}P^n" /> をとる。<InlineMath math="\mathbb{C}P^n = \mathbb{C}P^{n-1} \cup e^{2n}" /> なので、Lemma 5.1-1 (3) と同様に、<InlineMath math="i_* : H_j(\mathbb{C}P^{n-1}) \to H_j(\mathbb{C}P^n)" /> は、<InlineMath math="j \le 2n - 2" /> で同型である。ホモロジー群が自由なので、Proposition 6.1-3 と Proposition 6.2-1 (2) から、<InlineMath math="i^* : H^j(\mathbb{C}P^n) \to H^j(\mathbb{C}P^{n-1})" /> も、<InlineMath math="j \le 2n - 2" /> で同型である。</p>
                <p><InlineMath math="x \in H^2(\mathbb{C}P^n)" /> を、<InlineMath math="i^* x = x'" />（<InlineMath math="\mathbb{C}P^{n-1}" /> の生成元）となる生成元とする。帰納法の仮定から、<InlineMath math="x'^k" /> は <InlineMath math="H^{2k}(\mathbb{C}P^{n-1})" /> の生成元（<InlineMath math="k \le n - 1" />）で、<InlineMath math="i^*(x^k) = x'^k" /> と、<InlineMath math="i^*" /> が同型であることから、<InlineMath math="x^k" /> は <InlineMath math="H^{2k}(\mathbb{C}P^n)" /> の生成元である（<InlineMath math="k \le n - 1" />）。</p>
                <p>最後に、<InlineMath math="k = n" /> を示す。Corollary 7.2-2 より、<InlineMath math="H^2 \times H^{2n-2} \to H^{2n} \cong \mathbb{Z}" /> は完全対である。<InlineMath math="H^2 = \mathbb{Z} x" />、<InlineMath math="H^{2n-2} = \mathbb{Z} x^{n-1}" /> は階数1なので、完全対であることから、<InlineMath math="\langle x \cup x^{n-1}, [M] \rangle = \pm 1" /> で、<InlineMath math="x^n" /> は <InlineMath math="H^{2n}" /> の生成元である。<InlineMath math="H^{2n+2} = 0" /> から、<InlineMath math="x^{n+1} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、具体例に適用します。</p>

            <ContentBox type="example" title="Example 7.2-3 (複素射影空間のカップ積)">
                <p>(1) <InlineMath math="\mathbb{C}P^2" />：<InlineMath math="H^* = \mathbb{Z}[x]/(x^3)" /> で、<InlineMath math="x \cup x" /> が <InlineMath math="H^4" /> の生成元である。したがって、<InlineMath math="\mathbb{C}P^2" /> と、ホモロジー群が同型な <InlineMath math="S^2 \vee S^4" />（Example 6.4-4）は、ホモトピー同値でない。</p>
                <p>(2) <InlineMath math="\mathbb{C}P^3" />：<InlineMath math="1, x, x^2, x^3" /> が、<InlineMath math="H^0, H^2, H^4, H^6" /> の生成元である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、定理の仮定について、注意しておきます。</p>

            <ContentBox type="remark" title="ポアンカレ双対性の仮定">
                <p>ポアンカレ双対性は、多様体、閉（コンパクト）、向き付けられている、という3つの仮定のうち、どれを外しても、そのままでは成り立ちません。コンパクトでない場合は、コンパクトな台をもつコホモロジーが必要になり、向き付けられていない場合は、<InlineMath math="\mathbb{Z}/2" /> 係数にするか、向きの局所系で捩ったコホモロジーを使います。例えば、実射影平面では、整係数で、<InlineMath math="H^1 = 0" />、<InlineMath math="H_1 = \mathbb{Z}/2" /> で、同型になりません。また、位相多様体でないポリヘドロン（球面を、2点で貼り合わせたものなど）では、双対性が崩れます。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>キャップ積は、<InlineMath math="H_k \times H^l \to H_{k-l}" /> を定め、<InlineMath math="\langle \psi, z \cap \varphi \rangle = \langle \varphi \cup \psi, z \rangle" /> を満たす（Definition 7.2-1、Proposition 7.2-2）。</li>
                    <li>向き付けられた閉多様体では、<InlineMath math="[M] \cap (-) : H^k \to H_{n-k}" /> が同型である（Theorem 7.2-1）。</li>
                    <li>ベッチ数は <InlineMath math="b_k = b_{n-k}" /> で、奇数次元では、<InlineMath math="\chi_H = 0" /> である（Corollary 7.2-1）。</li>
                    <li>ホモロジー群が自由なとき、カップ積は完全対で（Corollary 7.2-2）、<InlineMath math="H^*(\mathbb{C}P^n) = \mathbb{Z}[x]/(x^{n+1})" /> が従う（Theorem 7.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
