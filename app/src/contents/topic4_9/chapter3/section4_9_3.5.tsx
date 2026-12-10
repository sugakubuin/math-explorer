import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExcisionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">相対ホモロジー <InlineMath math="H_n(X, A)" /> は、<InlineMath math="A" /> の「内側」の情報を無視した量です。そうであれば、<InlineMath math="A" /> の中の、<InlineMath math="A" /> の境界から離れた部分を、空間から切り取っても、相対ホモロジーは変わらないはずです。これを正確に述べたのが、切除定理です。この定理は、ホモロジー群を、局所的な情報に帰着させる基本原理で、マイヤー＝ビートリス完全系列、球面のホモロジー群の計算、次章以降の多くの結果の基礎になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">切除定理の主張</h2>

            <p className="leading-relaxed">証明の鍵は、空間の開被覆に対して、各特異単体を、被覆の各集合に入るほど小さな単体に分割できる、という事実です。まず、小さなチェインを定義します。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (小さなチェイン)">
                <p>空間 <InlineMath math="X" /> の部分集合の族 <InlineMath math="\mathcal{U} = \{U_j\}" /> で、内部の和集合が <InlineMath math="X" /> になるもの（<InlineMath math="\displaystyle \bigcup_j \mathrm{int}\, U_j = X" />）をとる。<InlineMath math="C_n(X)" /> の部分群 <InlineMath math="C_n^{\mathcal{U}}(X)" /> を、各特異単体の像が、ある <InlineMath math="U_j" /> に含まれるような特異単体で生成される部分群とする。<InlineMath math="C_*^{\mathcal{U}}(X)" /> は、<InlineMath math="\partial" /> で閉じた部分複体である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (2つの集合による被覆)">
                <p><InlineMath math="\mathcal{U} = \{A, B\}" />（<InlineMath math="\mathrm{int}\, A \cup \mathrm{int}\, B = X" />）のとき、<InlineMath math="C_n^{\mathcal{U}}(X) = C_n(A) + C_n(B)" /> である。<InlineMath math="X = S^1" /> を、2つの開弧 <InlineMath math="A, B" /> で覆えば、<InlineMath math="S^1" /> を一周する特異1単体は、<InlineMath math="C_1^{\mathcal{U}}" /> に属さないが、2つの弧に分割した和は、属する。</p>
            </ContentBox>

            <p className="leading-relaxed">次の命題が、切除定理の本体です。標準単体 <InlineMath math="\Delta^n" /> を、重心細分で繰り返し細かく分割する操作を使います。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (小さなチェイン)">
                <p>包含写像 <InlineMath math="\iota : C_*^{\mathcal{U}}(X) \to C_*(X)" /> は、鎖ホモトピー同値である。すなわち、鎖写像 <InlineMath math="\rho : C_*(X) \to C_*^{\mathcal{U}}(X)" /> で、<InlineMath math="\rho \iota = \mathrm{id}" />、<InlineMath math="\iota \rho \simeq \mathrm{id}" /> を満たし、鎖ホモトピー <InlineMath math="D" /> が <InlineMath math="C_*^{\mathcal{U}}(X)" /> を <InlineMath math="C_*^{\mathcal{U}}(X)" /> に写すものがある。特に、<InlineMath math="\iota_*" /> は、ホモロジー群の同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>証明は4段階からなる。</p>
                <p>(i) <b>重心細分。</b> 単体 <InlineMath math="\lambda" /> の線形チェインに対し、重心細分 <InlineMath math="S(\lambda)" /> を、重心を <InlineMath math="b_\lambda" /> として、帰納的に <InlineMath math="S(\lambda) = b_\lambda \cdot S(\partial \lambda)" />（錐、cone）で定める。<InlineMath math="S" /> は鎖写像で、<InlineMath math="\mathrm{id}" /> と鎖ホモトピック、すなわち、<InlineMath math="\partial T + T \partial = \mathrm{id} - S" /> を満たす <InlineMath math="T(\lambda) = b_\lambda \cdot (\lambda - T \partial \lambda)" /> がとれる。細分で得られる単体の直径は、元の単体の直径の <InlineMath math="n/(n+1)" /> 倍以下である。</p>
                <p>(ii) <b>特異チェインへの拡張。</b> 特異単体 <InlineMath math="\sigma : \Delta^n \to X" /> に対し、<InlineMath math="S\sigma = \sigma_\# S(\mathrm{id}_{\Delta^n})" />、<InlineMath math="T\sigma = \sigma_\# T(\mathrm{id}_{\Delta^n})" /> と定めると、<InlineMath math="S" /> は鎖写像、<InlineMath math="T" /> は <InlineMath math="\partial T + T \partial = \mathrm{id} - S" /> を満たす。</p>
                <p>(iii) <b>反復。</b> <InlineMath math="\displaystyle D_m = \sum_{0 \le i < m} T S^i" /> は、<InlineMath math="\partial D_m + D_m \partial = \mathrm{id} - S^m" /> を満たす。</p>
                <p>(iv) <b>十分小さくなること。</b> 特異単体 <InlineMath math="\sigma" /> に対し、<InlineMath math="\{\sigma^{-1}(\mathrm{int}\, U_j)\}" /> は、コンパクトな <InlineMath math="\Delta^n" /> の開被覆なので、ルベーグ数が存在し、(i) の直径の評価から、十分大きな <InlineMath math="m" /> で、<InlineMath math="S^m \sigma" /> のすべての単体は、ある <InlineMath math="\sigma^{-1}(U_j)" /> に入る。そのような最小の <InlineMath math="m(\sigma)" /> をとり、<InlineMath math="D\sigma = D_{m(\sigma)}\sigma" /> と定め、<InlineMath math="\rho = \mathrm{id} - \partial D - D \partial" /> とおく。<InlineMath math="\rho" /> の値は <InlineMath math="C^{\mathcal{U}}" /> に入り、<InlineMath math="C^{\mathcal{U}}" /> 上では <InlineMath math="m = 0" /> なので <InlineMath math="D = 0" />、<InlineMath math="\rho \iota = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題から、切除定理を、次の形で証明できます。この形は、マイヤー＝ビートリス完全系列（§4.1）でも使います。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (切除定理)">
                <p><InlineMath math="Z \subset A \subset X" /> で、<InlineMath math="Z" /> の閉包が <InlineMath math="A" /> の内部に含まれる（<InlineMath math="\overline{Z} \subset \mathrm{int}\, A" />）とする。このとき、包含写像 <InlineMath math="(X \setminus Z, A \setminus Z) \to (X, A)" /> は、すべての <InlineMath math="n" /> で同型を導く。</p>
                <BlockMath math="H_n(X \setminus Z, A \setminus Z) \xrightarrow{\ \cong\ } H_n(X, A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = X \setminus Z" /> とおく。<InlineMath math="\mathrm{int}\, B = X \setminus \overline{Z}" /> と <InlineMath math="\mathrm{int}\, A \supset \overline{Z}" /> から、<InlineMath math="\mathrm{int}\, A \cup \mathrm{int}\, B = X" /> である。<InlineMath math="\mathcal{U} = \{A, B\}" /> とすると、<InlineMath math="C_*^{\mathcal{U}} = C_*(A) + C_*(B)" /> で、<InlineMath math="A \cap B = A \setminus Z" /> である。</p>
                <p>群の同型定理により、<InlineMath math="C_n(B) / C_n(A \cap B) \to (C_n(A) + C_n(B)) / C_n(A)" /> は同型で、これは、鎖写像として、<InlineMath math="C_*(B, A \cap B) \to C_*^{\mathcal{U}} / C_*(A)" /> の同型である。</p>
                <p>次に、2つの短完全系列 <InlineMath math="0 \to C(A) \to C^{\mathcal{U}} \to C^{\mathcal{U}} / C(A) \to 0" /> と <InlineMath math="0 \to C(A) \to C(X) \to C(X, A) \to 0" /> の長完全系列を、包含写像で比べる。Proposition 3.5-1 より、<InlineMath math="H_n(C^{\mathcal{U}}) \to H_n(X)" /> は同型で、<InlineMath math="H_n(A)" /> 上は恒等写像なので、五項補題（Proposition 3.3-2）と Proposition 3.3-1 により、<InlineMath math="H_n(C^{\mathcal{U}}/C(A)) \to H_n(X, A)" /> は同型である。以上を合成して、<InlineMath math="H_n(B, A \cap B) \to H_n(X, A)" /> が同型であることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">切除定理の最も基本的な使い方は、局所ホモロジーの考察です。</p>

            <ContentBox type="example" title="Example 3.5-2 (局所ホモロジー)">
                <p>空間 <InlineMath math="X" /> の点 <InlineMath math="x" /> と、その開近傍 <InlineMath math="U" /> について、<InlineMath math="Z = X \setminus U" />、<InlineMath math="A = X \setminus \{x\}" /> とおくと、<InlineMath math="Z" /> は閉集合で、<InlineMath math="x \in U" /> から <InlineMath math="\overline{Z} = Z \subset \mathrm{int}\, A = X \setminus \{x\}" />（<InlineMath math="X" /> がハウスドルフのとき）である。切除定理により、次の同型を得る。</p>
                <BlockMath math="H_n(U, U \setminus \{x\}) \cong H_n(X, X \setminus \{x\})" />
                <p>これは、点 <InlineMath math="x" /> での局所ホモロジーが、<InlineMath math="x" /> の近傍だけで決まることを表し、多様体の向き付け（§7.1）の出発点になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">良い対と商空間</h2>

            <p className="leading-relaxed">切除定理の最も重要な応用は、相対ホモロジーを、商空間の被約ホモロジーとして計算することです。そのためには、<InlineMath math="A" /> の近傍が、<InlineMath math="A" /> に変形レトラクトする状況が必要です。</p>

            <ContentBox type="definition" title="Definition 3.5-2 (良い対)">
                <p>空でない閉部分空間 <InlineMath math="A \subset X" /> が、<InlineMath math="X" /> の開近傍 <InlineMath math="V" /> を持ち、<InlineMath math="V" /> が <InlineMath math="A" /> へ強変形レトラクトする（ホモトピー <InlineMath math="F_t" /> で、<InlineMath math="F_0 = \mathrm{id}" />、<InlineMath math="F_1(V) \subset A" />、<InlineMath math="F_t|_A = \mathrm{id}" />）とき、<InlineMath math="(X, A)" /> を<b>良い対（good pair）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (良い対の例)">
                <p>(1) <InlineMath math="(D^n, S^{n-1})" /> は良い対である。<InlineMath math="V = \{ x : |x| > 1/2 \}" /> は <InlineMath math="S^{n-1}" /> を変形レトラクトとする。</p>
                <p>(2) 有限 CW 対 <InlineMath math="(X, A)" /> は、<InlineMath math="A \ne \emptyset" /> ならば、良い対である（胞体の中心を除いた変形で、<InlineMath math="A" /> の近傍が <InlineMath math="A" /> に縮む）。</p>
                <p>(3) 開区間 <InlineMath math="(0, 1)" /> と、その1点 <InlineMath math="A = \{1/2\}" /> は、閉部分空間 <InlineMath math="A" /> が近傍 <InlineMath math="(1/4, 3/4)" /> の変形レトラクトなので、良い対である。</p>
            </ContentBox>

            <p className="leading-relaxed">良い対では、相対ホモロジーが、商空間の被約ホモロジーと一致します。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (良い対と商空間)">
                <p><InlineMath math="(X, A)" /> が良い対ならば、商写像 <InlineMath math="q : (X, A) \to (X/A, A/A)" /> は、すべての <InlineMath math="n" /> で同型を導く。</p>
                <BlockMath math="H_n(X, A) \cong H_n(X/A, A/A) \cong \tilde{H}_n(X/A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> を、<InlineMath math="A" /> に強変形レトラクトする開近傍とし、商空間の対を、<InlineMath math="\bar{X} = X/A" />、<InlineMath math="\bar{A} = A/A" />（1点）、<InlineMath math="\bar{V} = V/A" /> と書く。次の2種類の写像は、どちらも同型である。</p>
                <p>(a) 包含写像 <InlineMath math="(X, A) \to (X, V)" /> と、<InlineMath math="(\bar{X}, \bar{A}) \to (\bar{X}, \bar{V})" /> が導く写像。<InlineMath math="V" /> が <InlineMath math="A" /> に強変形レトラクトするので、<InlineMath math="H_n(A) \to H_n(V)" /> は同型で、対の長完全系列の間に五項補題（Proposition 3.3-2）を適用して、<InlineMath math="H_n(X, A) \to H_n(X, V)" /> は同型である。同じ変形が、<InlineMath math="\bar{V}" /> を1点 <InlineMath math="\bar{A}" /> に変形レトラクトするので、商の側も同様である。</p>
                <p>(b) 包含写像 <InlineMath math="(X \setminus A, V \setminus A) \to (X, V)" /> と、<InlineMath math="(\bar{X} \setminus \bar{A}, \bar{V} \setminus \bar{A}) \to (\bar{X}, \bar{V})" /> が導く写像。<InlineMath math="A" /> は閉集合で、<InlineMath math="V" /> は開集合なので、<InlineMath math="\overline{A} = A \subset \mathrm{int}\, V = V" /> で、切除定理（Theorem 3.5-1、<InlineMath math="Z = A" />）より、前者は同型である。後者も、<InlineMath math="Z = \bar{A}" /> に対する切除定理による。</p>
                <p>商写像 <InlineMath math="q" /> は、これらの対を、上の対から下の対へ写し、包含写像と可換である。<InlineMath math="q" /> は、<InlineMath math="X \setminus A" /> から <InlineMath math="\bar{X} \setminus \bar{A}" /> への同相写像（<InlineMath math="X \setminus A" /> が飽和した開集合なので）を導き、<InlineMath math="(X \setminus A, V \setminus A) \to (\bar{X} \setminus \bar{A}, \bar{V} \setminus \bar{A})" /> は、同型を導く。したがって、(a)、(b) の同型を介して、<InlineMath math="q_* : H_n(X, A) \to H_n(\bar{X}, \bar{A})" /> は同型である。最後に、Proposition 3.4-4 より、<InlineMath math="H_n(\bar{X}, \bar{A}) \cong \tilde{H}_n(X/A)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、球面のペアに適用します。</p>

            <ContentBox type="example" title="Example 3.5-4 (商空間への応用)">
                <p><InlineMath math="(D^n, S^{n-1})" /> では、<InlineMath math="D^n / S^{n-1} \cong S^n" /> なので、<InlineMath math="H_k(D^n, S^{n-1}) \cong \tilde{H}_k(S^n)" /> である。一方、Example 3.4-2 (2) より、<InlineMath math="H_k(D^n, S^{n-1}) \cong \tilde{H}_{k-1}(S^{n-1})" /> なので、次の次元の下降を得る。</p>
                <BlockMath math="\tilde{H}_k(S^n) \cong \tilde{H}_{k-1}(S^{n-1})" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面のホモロジー群</h2>

            <p className="leading-relaxed">Example 3.5-4 の次元の下降を繰り返すと、球面のホモロジー群が求まります。2.4節の単体ホモロジーでは、三角形分割を使いましたが、ここでは、球面そのものの特異ホモロジーが、決定されます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (球面のホモロジー群)">
                <p><InlineMath math="n \ge 0" /> について、次が成り立つ。</p>
                <BlockMath math="\tilde{H}_k(S^n) \cong \begin{cases} \mathbb{Z} & (k = n) \\ 0 & (k \ne n) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 0" /> のとき、<InlineMath math="S^0" /> は2点なので、<InlineMath math="H_0(S^0) = \mathbb{Z}^2" />、<InlineMath math="\tilde{H}_0(S^0) = \mathbb{Z}" /> で、他の <InlineMath math="\tilde{H}_k = 0" /> である。<InlineMath math="n \ge 1" /> では、Example 3.5-4 を繰り返して、<InlineMath math="\tilde{H}_k(S^n) \cong \tilde{H}_{k-1}(S^{n-1}) \cong \cdots \cong \tilde{H}_{k-n}(S^0)" /> を得る。<InlineMath math="k - n = 0" /> のときだけ <InlineMath math="\mathbb{Z}" />、それ以外は 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面のホモロジー群から、次の位相的な結果が、ただちに従います。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (球面の位相的な性質)">
                <p>(1) <InlineMath math="m \ne n" /> ならば、<InlineMath math="S^m" /> と <InlineMath math="S^n" /> は、ホモトピー同値でない。特に、同相でない。</p>
                <p>(2) 球面 <InlineMath math="S^{n-1}" /> は、閉球体 <InlineMath math="D^n" /> のレトラクトでない。</p>
                <p>(3) 球面 <InlineMath math="S^n" /> は可縮でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="m \ne n" /> ならば、Theorem 3.5-3 より、<InlineMath math="\tilde{H}_m(S^m) = \mathbb{Z}" /> と <InlineMath math="\tilde{H}_m(S^n) = 0" /> が異なる。Theorem 3.2-2 より、ホモトピー同値ならば、ホモロジー群が同型になるので、矛盾する。</p>
                <p>(2) レトラクション <InlineMath math="r : D^n \to S^{n-1}" /> があれば、<InlineMath math="r \circ i = \mathrm{id}_{S^{n-1}}" /> から、<InlineMath math="\mathrm{id} = r_* i_* : \tilde{H}_{n-1}(S^{n-1}) \to \tilde{H}_{n-1}(D^n) = 0 \to \tilde{H}_{n-1}(S^{n-1})" /> となる。<InlineMath math="\tilde{H}_{n-1}(S^{n-1}) = \mathbb{Z} \ne 0" /> なので、矛盾する。</p>
                <p>(3) 可縮ならば <InlineMath math="\tilde{H}_n(S^n) = 0" /> だが、<InlineMath math="\tilde{H}_n(S^n) = \mathbb{Z}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">切除定理の役割について、補足します。</p>

            <ContentBox type="remark" title="切除定理の役割と公理的ホモロジー">
                <p>切除定理は、ホモトピー不変性、完全系列とともに、アイレンベルグ＝スティーンロッドの公理系の中心にある性質です。この3つの性質と、1点のホモロジー群を与えれば、CW 複体に対するホモロジー群が、一意に決まることが知られています。たとえば、K理論やコボルディズムなどの一般ホモロジー理論は、1点の値だけを変えて、この3つの性質を保ったものです。本章で、特異ホモロジーについて確かめた3つの性質（Theorem 3.2-2、Theorem 3.4-1、Theorem 3.5-1）は、それらの公理に対応しています。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>開被覆に対して、小さな特異単体からなるチェインは、鎖ホモトピー同値になる（Proposition 3.5-1、重心細分による）。</li>
                    <li>切除定理：<InlineMath math="\overline{Z} \subset \mathrm{int}\, A" /> のとき、<InlineMath math="Z" /> を切除しても、相対ホモロジーは変わらない（Theorem 3.5-1）。</li>
                    <li>良い対では、<InlineMath math="H_n(X, A) \cong \tilde{H}_n(X/A)" /> である（Theorem 3.5-2）。</li>
                    <li>球面のホモロジー群は、<InlineMath math="\tilde{H}_n(S^n) = \mathbb{Z}" /> で、他は0である（Theorem 3.5-3）。</li>
                    <li>これにより、<InlineMath math="S^m \not\simeq S^n" />（<InlineMath math="m \ne n" />）で、<InlineMath math="S^{n-1}" /> は <InlineMath math="D^n" /> のレトラクトでない（Corollary 3.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
