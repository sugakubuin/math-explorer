import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniversalCoefficientTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">これまで、ホモロジー群は整数係数で、コホモロジー群は、一般の係数群 <InlineMath math="G" /> で定義しました。整数係数のホモロジー群が分かっているとき、他の係数のホモロジー群やコホモロジー群は、どう決まるのでしょうか。ユニバーサル係数定理は、これに答え、<InlineMath math="H_n(X; G)" /> や <InlineMath math="H^n(X; G)" /> が、整数係数のホモロジー群と、2つの代数的な関手 Tor と Ext で、計算できることを述べます。本節では、まず Tor と Ext を定義し、定理を証明して、射影空間などの具体的な計算を行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">Tor と Ext</h2>

            <p className="leading-relaxed">アーベル群 <InlineMath math="A" /> に対し、自由アーベル群 <InlineMath math="F_0" /> と全射 <InlineMath math="F_0 \to A" /> をとると、その核 <InlineMath math="F_1" /> は、自由アーベル群の部分群なので自由で、短完全系列 <InlineMath math="0 \to F_1 \to F_0 \to A \to 0" /> を得ます。これを、<InlineMath math="A" /> の自由分解といいます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (Tor と Ext)">
                <p>アーベル群 <InlineMath math="A, G" /> と、<InlineMath math="A" /> の自由分解 <InlineMath math="0 \to F_1 \xrightarrow{f} F_0 \to A \to 0" /> に対し、次のアーベル群を、<b>捩れ積（Tor）</b> <InlineMath math="\mathrm{Tor}(A, G)" /> と、<b>拡大群（Ext）</b> <InlineMath math="\mathrm{Ext}(A, G)" /> と定める。</p>
                <BlockMath math="\begin{aligned} \mathrm{Tor}(A, G) &= \ker\bigl(f \otimes 1 : F_1 \otimes G \to F_0 \otimes G\bigr) \\ \mathrm{Ext}(A, G) &= \mathrm{coker}\bigl(f^* : \mathrm{Hom}(F_0, G) \to \mathrm{Hom}(F_1, G)\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (巡回群の Tor と Ext)">
                <p><InlineMath math="A = \mathbb{Z}/m" /> には、自由分解 <InlineMath math="0 \to \mathbb{Z} \xrightarrow{m} \mathbb{Z} \to \mathbb{Z}/m \to 0" /> がある。<InlineMath math="F_1 \otimes G = G" /> への <InlineMath math="f \otimes 1" /> は、<InlineMath math="m" /> 倍写像なので、<InlineMath math="\mathrm{Tor}(\mathbb{Z}/m, G) = \{g \in G : mg = 0\}" /> である。また、<InlineMath math="\mathrm{Hom}(\mathbb{Z}, G) = G" /> で、<InlineMath math="f^*" /> は <InlineMath math="m" /> 倍写像なので、<InlineMath math="\mathrm{Ext}(\mathbb{Z}/m, G) = G / mG" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義が、自由分解のとり方によらないことを、確認します。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (自由分解のとり方によらないこと)">
                <p><InlineMath math="A" /> の2つの自由分解 <InlineMath math="0 \to F_1 \xrightarrow{f} F_0 \to A \to 0" /> と <InlineMath math="0 \to F'_1 \xrightarrow{f'} F'_0 \to A \to 0" /> から、同型 <InlineMath math="\mathrm{Tor}(A, G) \cong \mathrm{Tor}'(A, G)" /> と <InlineMath math="\mathrm{Ext}(A, G) \cong \mathrm{Ext}'(A, G)" /> が定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_0" /> が自由なので、<InlineMath math="\mathrm{id}_A" /> は、<InlineMath math="\alpha_0 : F_0 \to F'_0" /> に持ち上がり、<InlineMath math="\alpha_0 f" /> の像が <InlineMath math="\ker(F'_0 \to A) = f'(F'_1)" /> に入るので、<InlineMath math="\alpha_1 : F_1 \to F'_1" /> を得る。逆向きにも、<InlineMath math="\beta_0, \beta_1" /> を作る。<InlineMath math="\beta_0 \alpha_0 - 1" /> は <InlineMath math="F_0" /> から <InlineMath math="f(F_1)" /> への写像で、<InlineMath math="F_0" /> が自由なので、<InlineMath math="f h = \beta_0 \alpha_0 - 1" /> となる <InlineMath math="h : F_0 \to F_1" /> がある。<InlineMath math="f" /> は単射なので、<InlineMath math="\beta_1 \alpha_1 - 1 = h f" /> である。</p>
                <p>Ext：<InlineMath math="\alpha_1^* : \mathrm{Hom}(F'_1, G) \to \mathrm{Hom}(F_1, G)" /> は、余核の間の写像を導く。<InlineMath math="\alpha_1^* \beta_1^* \varphi = \varphi \beta_1 \alpha_1 = \varphi + (\varphi h) f = \varphi + f^*(\varphi h)" /> は、余核で <InlineMath math="\varphi" /> に等しいので、<InlineMath math="\alpha_1^*" /> と <InlineMath math="\beta_1^*" /> は、互いに逆である。Tor：<InlineMath math="\alpha_1 \otimes 1" /> は、核の間の写像を導き、<InlineMath math="(\beta_1 \alpha_1 \otimes 1) x = x + (h \otimes 1)(f \otimes 1) x = x" />（<InlineMath math="x \in \ker (f \otimes 1)" />）なので、同様に同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Tor と Ext の基本的な性質を、まとめます。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (Tor と Ext の計算)">
                <p>(1) <InlineMath math="A" /> が自由ならば、<InlineMath math="\mathrm{Tor}(A, G) = \mathrm{Ext}(A, G) = 0" /> である。</p>
                <p>(2) <InlineMath math="\mathrm{Tor}(A \oplus A', G) = \mathrm{Tor}(A, G) \oplus \mathrm{Tor}(A', G)" />、<InlineMath math="\mathrm{Ext}" /> も同様である。</p>
                <p>(3) <InlineMath math="A" /> が有限生成ならば、<InlineMath math="\mathrm{Ext}(A, \mathbb{Z}) \cong \mathrm{Tors}(A)" /> であり（<InlineMath math="\mathrm{Tors}(A)" /> は、有限位数の元全体がなす <InlineMath math="A" /> の捩れ部分群）、<InlineMath math="\mathrm{Tor}(\mathbb{Z}/m, \mathbb{Z}/n) \cong \mathbb{Z}/\gcd(m, n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F_1 = 0" />、<InlineMath math="F_0 = A" /> とおく。(2) 自由分解の直和をとる。(3) 有限生成アーベル群は、自由部分と巡回群の直和なので、(1)(2) から、<InlineMath math="A = \mathbb{Z}/m" /> の場合に帰着する。Example 7.3-1 より、<InlineMath math="\mathrm{Ext}(\mathbb{Z}/m, \mathbb{Z}) = \mathbb{Z}/m" />、<InlineMath math="\mathrm{Tor}(\mathbb{Z}/m, \mathbb{Z}/n) = \{g \in \mathbb{Z}/n : mg = 0\} \cong \mathbb{Z}/\gcd(m, n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユニバーサル係数定理</h2>

            <p className="leading-relaxed">一般の係数群 <InlineMath math="G" /> のホモロジー群を、チェイン複体とのテンソル積で定義します。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (係数つきホモロジー群)">
                <p>アーベル群 <InlineMath math="G" /> に対し、<InlineMath math="H_n(X; G) = H_n(C_*(X) \otimes G)" /> を、<b><InlineMath math="G" /> 係数の <InlineMath math="n" /> 次ホモロジー群</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (係数つきホモロジー群の例)">
                <p>1点では、<InlineMath math="H_0(\mathrm{pt}; G) = G" />、<InlineMath math="H_n(\mathrm{pt}; G) = 0" />（<InlineMath math="n \ge 1" />）である。<InlineMath math="G = \mathbb{Z}" /> のときは、通常のホモロジー群である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、整数係数と一般係数のコホモロジー群の関係を与えます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (コホモロジーのユニバーサル係数定理)">
                <p>すべての空間 <InlineMath math="X" />、アーベル群 <InlineMath math="G" />、<InlineMath math="n \ge 0" /> について、次の短完全系列が存在し、分裂する。</p>
                <BlockMath math="0 \to \mathrm{Ext}(H_{n-1}(X), G) \to H^n(X; G) \xrightarrow{\ \kappa\ } \mathrm{Hom}(H_n(X), G) \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異チェイン群 <InlineMath math="C_n = C_n(X)" /> と、サイクル <InlineMath math="Z_n" />、バウンダリー <InlineMath math="B_n" /> について、<InlineMath math="0 \to Z_n \to C_n \xrightarrow{\partial} B_{n-1} \to 0" /> は、<InlineMath math="B_{n-1}" /> が自由なので分裂する。<InlineMath math="\mathrm{Hom}(-, G)" /> をとると、短完全系列 <InlineMath math="0 \to \mathrm{Hom}(B_{n-1}, G) \to C^n(X; G) \to \mathrm{Hom}(Z_n, G) \to 0" /> を得る。これらは、コチェイン複体の短完全系列をなし、両端の複体では、<InlineMath math="\delta" /> が0である（<InlineMath math="\partial \partial = 0" /> と、<InlineMath math="\partial Z_{n+1} = 0" /> による）。</p>
                <p>長完全系列は、次の形になる。ここで、連結準同型は、<InlineMath math="B_n \subset Z_n" /> への制限 <InlineMath math="i_n^*" /> である。</p>
                <BlockMath math="\begin{aligned} \mathrm{Hom}(Z_{n-1}, G) &\xrightarrow{i_{n-1}^*} \mathrm{Hom}(B_{n-1}, G) \to H^n(X; G) \\ &\to \mathrm{Hom}(Z_n, G) \xrightarrow{i_n^*} \mathrm{Hom}(B_n, G) \end{aligned}" />
                <p>したがって、<InlineMath math="0 \to \mathrm{coker}\, i_{n-1}^* \to H^n(X; G) \to \ker i_n^* \to 0" /> は完全である。<InlineMath math="\ker i_n^*" /> は、<InlineMath math="B_n" /> 上で0になる準同型の群、すなわち <InlineMath math="\mathrm{Hom}(H_n, G)" /> で、<InlineMath math="\mathrm{coker}\, i_{n-1}^*" /> は、自由分解 <InlineMath math="0 \to B_{n-1} \to Z_{n-1} \to H_{n-1} \to 0" /> から、<InlineMath math="\mathrm{Ext}(H_{n-1}, G)" /> である。右への写像は <InlineMath math="\kappa" /> である。</p>
                <p>分裂：<InlineMath math="C_n = Z_n \oplus B'_{n-1}" /> と分解する。<InlineMath math="\mathrm{Hom}(H_n, G)" /> の元は、<InlineMath math="B_n" /> 上で0の、<InlineMath math="Z_n \to G" /> と同じなので、<InlineMath math="B'_{n-1}" /> 上で0として、<InlineMath math="C_n \to G" /> に拡張する。これはコサイクルで（<InlineMath math="C_{n+1} = Z_{n+1} \oplus B'_n" /> で、<InlineMath math="\partial B'_n = B_n" /> の上で0）、<InlineMath math="\kappa" /> の分裂を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホモロジーについても、同様の定理が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (ホモロジーのユニバーサル係数定理)">
                <p>すべての空間 <InlineMath math="X" />、アーベル群 <InlineMath math="G" />、<InlineMath math="n \ge 0" /> について、次の短完全系列が存在する。</p>
                <BlockMath math="0 \to H_n(X) \otimes G \to H_n(X; G) \to \mathrm{Tor}(H_{n-1}(X), G) \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前の定理と同様に、<InlineMath math="0 \to Z_n \to C_n \to B_{n-1} \to 0" /> に <InlineMath math="- \otimes G" /> をとると、分裂しているので、短完全系列である。両端の複体の微分は0なので、長完全系列は、次の形になる。</p>
                <BlockMath math="\begin{aligned} B_n \otimes G &\xrightarrow{i_n \otimes 1} Z_n \otimes G \to H_n(X; G) \\ &\to B_{n-1} \otimes G \xrightarrow{i_{n-1} \otimes 1} Z_{n-1} \otimes G \end{aligned}" />
                <p><InlineMath math="\mathrm{coker}(i_n \otimes 1) = H_n \otimes G" />（テンソル積の右完全性）で、<InlineMath math="\ker(i_{n-1} \otimes 1) = \mathrm{Tor}(H_{n-1}, G)" />（自由分解 <InlineMath math="0 \to B_{n-1} \to Z_{n-1} \to H_{n-1} \to 0" />）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数係数のホモロジー群から、実射影空間の、ほかの係数でのホモロジー群・コホモロジー群を計算します。</p>

            <ContentBox type="example" title="Example 7.3-3 (実射影空間の計算)">
                <p>(1) <InlineMath math="H_k(\mathbb{R}P^n) = \mathbb{Z}, \mathbb{Z}/2, 0, \mathbb{Z}/2, \ldots" /> から、整係数コホモロジーは、<InlineMath math="H^k(\mathbb{R}P^n) = \mathrm{Hom}(H_k, \mathbb{Z}) \oplus \mathrm{Ext}(H_{k-1}, \mathbb{Z})" /> で、<InlineMath math="k = 0" /> と、<InlineMath math="k = n" /> が奇数のとき <InlineMath math="\mathbb{Z}" />、<InlineMath math="2 \le k \le n" /> が偶数のとき <InlineMath math="\mathbb{Z}/2" />、他は0である。例えば、<InlineMath math="\mathbb{R}P^2" /> は <InlineMath math="\mathbb{Z}, 0, \mathbb{Z}/2" />、<InlineMath math="\mathbb{R}P^3" /> は <InlineMath math="\mathbb{Z}, 0, \mathbb{Z}/2, \mathbb{Z}" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{Z}/2" /> 係数のホモロジー群は、<InlineMath math="H_k(\mathbb{R}P^n; \mathbb{Z}/2) = H_k \otimes \mathbb{Z}/2 \oplus \mathrm{Tor}(H_{k-1}, \mathbb{Z}/2)" /> で、<InlineMath math="0 \le k \le n" /> のすべてで <InlineMath math="\mathbb{Z}/2" /> である（<InlineMath math="k" /> が奇数のとき <InlineMath math="H_k \otimes \mathbb{Z}/2 = \mathbb{Z}/2" />、偶数のとき <InlineMath math="\mathrm{Tor}(\mathbb{Z}/2, \mathbb{Z}/2) = \mathbb{Z}/2" />）。</p>
                <p>(3) レンズ空間 <InlineMath math="L(p; q)" />：<InlineMath math="H_*(L) = \mathbb{Z}, \mathbb{Z}/p, 0, \mathbb{Z}" /> から、<InlineMath math="H^* = \mathbb{Z}, 0, \mathbb{Z}/p, \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">体係数では、Tor と Ext が消えます。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (有理数係数)">
                <p><InlineMath math="H_n(X)" /> が有限生成ならば、<InlineMath math="H_n(X; \mathbb{Q}) \cong H_n(X) \otimes \mathbb{Q} \cong \mathbb{Q}^{b_n}" /> で、<InlineMath math="H^n(X; \mathbb{Q}) \cong \mathrm{Hom}(H_n(X), \mathbb{Q}) \cong \mathbb{Q}^{b_n}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{Q}" /> は、平坦（<InlineMath math="- \otimes \mathbb{Q}" /> は単射を保つ）なので、<InlineMath math="\mathrm{Tor}(A, \mathbb{Q}) = 0" /> である。また、<InlineMath math="\mathbb{Q}" /> は可除群で、<InlineMath math="F_1 \to \mathbb{Q}" /> は <InlineMath math="F_0" /> に拡張できるので、<InlineMath math="\mathrm{Ext}(A, \mathbb{Q}) = 0" /> である。Theorem 7.3-1、7.3-2 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ポアンカレ双対性（Theorem 7.2-1）と合わせると、閉多様体の捩れ部分群についての対称性が得られます。</p>

            <ContentBox type="corollary" title="Corollary 7.3-2 (捩れ部分群の双対性)">
                <p><InlineMath math="M" /> が、向き付けられた連結な閉 <InlineMath math="n" /> 次元多様体で、ホモロジー群が有限生成ならば、<InlineMath math="0 \le k \le n - 1" /> について、次が成り立つ。</p>
                <BlockMath math="\mathrm{Tors}\, H_k(M) \cong \mathrm{Tors}\, H_{n-k-1}(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.3-1 より、<InlineMath math="H^{k+1}(M) = \mathrm{Hom}(H_{k+1}, \mathbb{Z}) \oplus \mathrm{Ext}(H_k, \mathbb{Z})" /> である。<InlineMath math="\mathrm{Hom}(H_{k+1}, \mathbb{Z})" /> は自由で、Proposition 7.3-1 (3) より、<InlineMath math="\mathrm{Ext}(H_k, \mathbb{Z}) \cong \mathrm{Tors}\, H_k" /> なので、<InlineMath math="\mathrm{Tors}\, H^{k+1}(M) \cong \mathrm{Tors}\, H_k(M)" /> である。ポアンカレ双対性より、<InlineMath math="H^{k+1}(M) \cong H_{n-k-1}(M)" /> なので、<InlineMath math="\mathrm{Tors}\, H_{n-k-1}(M) \cong \mathrm{Tors}\, H_k(M)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系を、具体的な多様体で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-4 (捩れ部分群の双対性の例)">
                <p>(1) 向き付けられた閉3次元多様体では、<InlineMath math="k = 2" /> として、<InlineMath math="\mathrm{Tors}\, H_2 \cong \mathrm{Tors}\, H_0 = 0" /> なので、<InlineMath math="H_2" /> は自由である。<InlineMath math="k = 1" /> では、<InlineMath math="\mathrm{Tors}\, H_1 \cong \mathrm{Tors}\, H_1" /> で、自明な条件である。</p>
                <p>(2) <InlineMath math="\mathbb{R}P^3" />：<InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> で整合する。向き付け不可能な <InlineMath math="\mathbb{R}P^2" /> では、<InlineMath math="H_1 = \mathbb{Z}/2" /> が、<InlineMath math="H_{2-1-1} = H_0 = \mathbb{Z}" /> に対応せず、Corollary 7.3-2 が成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの定理の意味を、整理しておきます。</p>

            <ContentBox type="remark" title="ユニバーサル係数定理の見方">
                <p>2つの定理は、整係数のホモロジー群が、すべての係数のホモロジー・コホモロジーを、決定することを意味します。ただし、分裂は自然ではないので、写像による振る舞い（準同型の対応）は、一般には、完全には決まりません。整係数コホモロジーの捩れは、ホモロジーの捩れが、1つ上の次数にずれたものです。体係数では、捩れが消え、ベッチ数だけが残ります。<InlineMath math="\mathbb{Z}/p" /> 係数のホモロジー群の次元は、整係数のホモロジー群の、<InlineMath math="p" />-捩れと階数の情報を併せたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>Tor と Ext は、自由分解から定義され、巡回群では <InlineMath math="G[m]" /> と <InlineMath math="G/mG" /> になる（Definition 7.3-1、Proposition 7.3-1）。</li>
                    <li><InlineMath math="H^n(X; G) \cong \mathrm{Hom}(H_n, G) \oplus \mathrm{Ext}(H_{n-1}, G)" />（Theorem 7.3-1）。</li>
                    <li><InlineMath math="H_n(X; G) \cong H_n \otimes G \oplus \mathrm{Tor}(H_{n-1}, G)" /> の、短完全系列（Theorem 7.3-2）。</li>
                    <li>閉多様体では、捩れ部分群が、<InlineMath math="k" /> 次と <InlineMath math="n - k - 1" /> 次で対応する（Corollary 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
